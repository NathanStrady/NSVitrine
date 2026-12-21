'use client'

import React, {useState} from "react";
import {AnimatePresence, motion, useReducedMotion} from "framer-motion";
import SectionContainer from "@/app/components/Sections/SectionContainer";
import SectionHeader from "@/app/components/Sections/SectionHeader";
import {createParcoursData} from "@/app/components/Parcours/parcoursInfos";
import Timeline from "@/app/components/Timeline/Timeline";
import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";

const Parcours = () => {
    const {content} = useLanguage();
    const parcoursData = createParcoursData(content.parcours);
    const [activeCategory, setActiveCategory] = useState<"academic" | "professional">("academic");
    const activeExperiences = parcoursData[activeCategory];
    const prefersReducedMotion = useReducedMotion();
    const transition = {duration: prefersReducedMotion ? 0 : 0.25, ease: "easeInOut" as const};
    const categories = [
        {id: "professional" as const, title: content.ui.sections.professionalPath},
        {id: "academic" as const, title: content.ui.sections.academicPath},
    ];

    return (
        <SectionContainer id="Parcours" tone={3}>
            <div className="flex w-full flex-col">
                <Reveal initialY={40} delay={0.7}>
                    <>
                        <SectionHeader
                            text={content.ui.sections.pathwayTitle}
                            highlightText=""
                            eyebrow={content.ui.sections.eyebrow}
                        />
                        <div className="experience-panel">
                            <div className="experience-tabs" role="group" aria-label={content.ui.sections.pathwayTitle}>
                                {categories.map((category) => (
                                    <motion.button
                                        key={category.id}
                                        type="button"
                                        className={`experience-tab${activeCategory === category.id ? " is-active" : ""}`}
                                        aria-pressed={activeCategory === category.id}
                                        onClick={() => setActiveCategory(category.id)}
                                        whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
                                    >
                                        {activeCategory === category.id && (
                                            <motion.span
                                                layoutId="experience-tab-indicator"
                                                className="experience-tab-indicator"
                                                transition={transition}
                                            />
                                        )}
                                        <span className="experience-tab-label">{category.title}</span>
                                    </motion.button>
                                ))}
                            </div>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={activeCategory}
                                    initial={prefersReducedMotion ? false : {opacity: 0, y: 8}}
                                    animate={{opacity: 1, y: 0}}
                                    exit={prefersReducedMotion ? undefined : {opacity: 0, y: -8}}
                                    transition={transition}
                                >
                                    <Timeline items={activeExperiences} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </>
                </Reveal>
            </div>
        </SectionContainer>
    )
}

export default Parcours;