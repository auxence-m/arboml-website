export function scrollToService(id: string) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: "instant", block: "start" });
    }
}

export function formatPhoneNumber(phone: string): {display: string, dial: string} {
    const digits = phone.replace(/\D/g, "");
    const match = digits.match(/^1?(\d{3})(\d{3})(\d{4})$/);

    if (!match) {
        throw new Error("Expected a 10-digit phone number with an optional +1 prefix.");
    }

    const [, area, exchange, line] = match;

    return {
        display: `(${area}) ${exchange}-${line}`, // CLIENT_PHONE
        dial: `+1${area}${exchange}${line}`,      // PHONE_DIAL
    };
}

export function formatSubmittedAt(date: Date): string {
    const montrealTime = new Intl.DateTimeFormat("fr-CA", {
        timeZone: "America/Toronto",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
        timeZoneName: "short",
    });

    const parts = Object.fromEntries(
        montrealTime.formatToParts(date).map(({ type, value }) => [type, value])
    );

    return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second} ${parts.timeZoneName}`;
}

export function formatServices(services: readonly string[]): string {
    if (services.length < 2) return services.join("");

    const lastService = services[services.length - 1];
    return `${services.slice(0, -1).join(", ")} & ${lastService}`;
}

export function splitFullName(fullName: string): {firstName: string, lastName: string} {
    const [firstName = "", ...rest] = fullName.trim().split(/\s+/);
    return { firstName, lastName: rest.join(" ") };
}