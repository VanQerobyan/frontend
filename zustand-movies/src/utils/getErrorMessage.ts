import axios from "axios";

export const getErrorMessage = (error: unknown, fallback: string): string => {
    if (!axios.isAxiosError(error)) {
        return error instanceof Error ? error.message : fallback;
    }
    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
        return "Սերվերը ժամանակին չպատասխանեց։ Կրկին փորձիր։";
    }
    if (error.code === "ERR_CANCELED") return "Հարցումը չեղարկվել է։";
    if (!error.response) {
        return "Չհաջողվեց կապվել սերվերի հետ։ Ստուգիր կապն ու սերվերի աշխատանքը։";
    }
    const messages: Record<number, string> = {
        400: "Ուղարկված տվյալները սխալ են։ Ստուգիր ֆորմի դաշտերը։",
        401: "Այս գործողության համար անհրաժեշտ է մուտք գործել։",
        403: "Այս գործողության համար հասանելիություն չունես։",
        404: "Հարցվող ֆիլմը կամ հասցեն չի գտնվել։",
        409: "Տվյալները հակասում են սերվերում արդեն գոյություն ունեցող տվյալներին։",
        422: "Սերվերը չի ընդունել տվյալները։ Ստուգիր ֆորմի դաշտերը։",
        429: "Հարցումները շատ են։ Մի փոքր սպասիր և կրկին փորձիր։",
    };
    if (error.response.status >= 500) {
        return "Սերվերի աշխատանքի ընթացքում սխալ է առաջացել։ Կրկին փորձիր ավելի ուշ։";
    }
    return messages[error.response.status] ?? fallback;
};