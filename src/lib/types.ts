export type ContactFormState = {
    formErrorMessage?: string;
    errors?: {
        fullName?: string[];
        email?: string[];
        phoneNumber?: string[];
        municipality?: string[];
        services?: string[];
        description?: string[];
        consent?: string[];
    };
};
export type ContactFormData = {
    fullName: string;
    email: string;
    phoneNumber: string;
    municipality: string;
    services: string[];
    description: string;
    submissionId: string;
    submittedAt: string;
};