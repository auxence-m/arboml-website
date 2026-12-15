import "server-only";


import {formatPhoneNumber, formatServices, formatSubmittedAt, splitFullName} from "@/lib/utils";
import {Resend} from "resend";
import {ContactFormData} from "@/lib/types";
import {services as servicesNames} from "@/lib/data";

const apiKey = process.env.RESEND_API_KEY;
if (!apiKey) {
    throw new Error("Missing contact email configuration.");
}

const resend = new Resend(apiKey);

export async function sendContactEmails(data: ContactFormData) : Promise<void> {
    const {fullName, email, phoneNumber, services, municipality, description, submissionId, submittedAt} = data;

    const {display, dial} = formatPhoneNumber(phoneNumber);
    const {firstName} = splitFullName(fullName);

    const labels = servicesNames
        .filter(({name}) => services.includes(name))
        .map(({value}) => value);

    const { data: result, error } = await resend.batch.send(
        [
            {
                from: "ARBOML <soumissions@notification.arboml.ca>",
                to: "auxencemedja@gmail.com", // TODO: UPDATE THIS TO info@arboml.ca
                template: {
                    id: "estimate-request",
                    variables: {
                        FULL_NAME: fullName,
                        EMAIL_ADDRESS: email,
                        MESSAGE: description,
                        MESSAGE_LENGTH: description.length,
                        MUNICIPALITY: municipality,
                        PHONE_DIAL: dial,
                        PHONE_NUMBER: display,
                        SERVICES: formatServices(labels),
                        SUBMITTED_AT: formatSubmittedAt(new Date(submittedAt)),
                    }
                }
            },
            {
                from: "ARBOML <soumissions@notification.arboml.ca>",
                to: email,
                template: {
                    id: "client-confirmation",
                    variables: {
                        CLIENT_FIRST_NAME: firstName,
                        FULL_NAME: fullName,
                        EMAIL_ADDRESS: email,
                        MESSAGE: description,
                        MUNICIPALITY: municipality,
                        PHONE_NUMBER: display,
                        SERVICES: formatServices(labels),
                    }
                }
            }
        ],
        {
            idempotencyKey: `contact-form-${submissionId}`
        },
    );

    if (error) {
        throw new Error("Email batch send failed: " + error.message);
    }

    if (!result || result.data.length !== 2) {
        throw new Error("Incomplete email batch response.");
    }
}