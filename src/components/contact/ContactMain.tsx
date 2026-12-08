import {EmailCard, EstimateCard, PaymentMethodsCard, PhoneCard, ServiceAreaCard, SocialReviewsCard} from "@/components/contact/ContactCards";
import ContactForm from "@/components/contact/ContactForm";


function ContactSidebar() {
    return (
        <div className="lg:col-span-5 flex flex-col h-full gap-4">
            <PhoneCard />
            <EmailCard />
            <PaymentMethodsCard />
            <SocialReviewsCard />
            <ServiceAreaCard />
            <EstimateCard />
        </div>
    );
}

export default function ContactMain() {
    return (
        <section className="w-full py-16 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                    <ContactSidebar />
                    <ContactForm />
                </div>
            </div>
        </section>
    );
}