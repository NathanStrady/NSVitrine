import type { Dictionary } from "@/content"

export type ParcoursItem = {
    title: string;
    description: string;
    date: string;
    logo?: string;
};

export const createParcoursData = (t: Dictionary["parcours"]) => ({
    academic: [
        { ...t.academic.rubika, logo: "/images/rubika.png" },
        { ...t.academic.but, logo: "/images/uphf.png" },
        { ...t.academic.bac },
    ] satisfies ParcoursItem[],
    professional: [
        { ...t.pro.skfApprentice, logo: "/images/skf.png" },
        { ...t.pro.skfTemp, logo: "/images/skf.png" },
        { ...t.pro.skfIntern, logo: "/images/skf.png" },
    ] satisfies ParcoursItem[],
})