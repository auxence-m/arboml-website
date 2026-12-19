import "server-only";


import {formatPhoneNumber, formatServices, formatSubmittedAt, splitFullName} from "@/lib/utils";
import {Resend} from "resend";
import {ContactFormData} from "@/lib/types";
import {services} from "@/lib/data";

const apiKey = process.env.RESEND_API_KEY;
if (!apiKey) {
    throw new Error("Missing RESEND_API_KEY");
}

const resend = new Resend(apiKey);

export async function sendContactEmails(data: ContactFormData) : Promise<void> {
    const {fullName, email, phoneNumber, municipality, description, submissionId, submittedAt} = data;

    const {display, dial} = formatPhoneNumber(phoneNumber);
    const {firstName} = splitFullName(fullName);

    const labels = data.services.map((name) =>
        services.find(service => service.name === name)!.value);

    const { data: result, error } = await resend.batch.send(
        [
            {
                from: process.env.RESEND_FROM_EMAIL!,
                to: process.env.RESEND_BUSINESS_EMAIL!,
                replyTo: email,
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
                from: process.env.RESEND_FROM_EMAIL!,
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
        throw new Error(error.message);
    }

    if (!result || result.data.length !== 2) {
        throw new Error("Incomplete email batch response.");
    }
}