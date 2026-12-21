import type { Dictionary } from "@/content"
import type { TimelineItem } from "@/app/components/Timeline/Timeline";

export const createParcoursData = (t: Dictionary["parcours"]) => ({
    academic: [
        { ...t.academic.rubika, logo: "/images/rubika.png" },
        { ...t.academic.but, logo: "/images/uphf.png" },
    ] satisfies TimelineItem[],
    professional: [
        { ...t.pro.skfApprentice, logo: "/images/skf.png" },
        { ...t.pro.skfTemp, logo: "/images/skf.png" },
        { ...t.pro.skfIntern, logo: "/images/skf.png" },
    ] satisfies TimelineItem[],
})