'use client'

import React from "react";
import SectionContainer from "@/app/components/Sections/SectionContainer";
import SectionHeader from "@/app/components/Sections/SectionHeader";
import {createParcoursData} from "@/app/components/Parcours/parcoursInfos";
import Timeline from "@/app/components/Timeline/Timeline";
import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";

const Parcours = () => {
    const {content} = useLanguage();
    const parcoursData = createParcoursData(content.parcours);

    return (
        <SectionContainer id="Parcours">
            <div className="flex w-full flex-col">
                <SectionHeader text={content.ui.sections.pathwayTitle} highlightText="" eyebrow={content.ui.sections.eyebrow}/>
                <Reveal initialY={40} delay={0.7}>
                    <div className="p-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="px-8 py-6 w-full card card-shadow space-y-3">
                            <h1 className="text-[22px] md:text-[30px] text-start font-semibold">
                                🎓 {" "}<span className="highlight">{content.ui.sections.academicPath}</span>
                            </h1>
                            <Timeline items={parcoursData.academic} />
                        </div>
                        <div className="px-8 py-6 w-full card card-shadow space-y-3">
                            <h1 className="text-[22px] md:text-[30px] text-start font-semibold">
                                💼 {" "}<span className="highlight">{content.ui.sections.professionalPath}</span>
                            </h1>
                            <Timeline items={parcoursData.professional} />
                        </div>
                    </div>
                </Reveal>
            </div>
        </SectionContainer>
    )
}

export default Parcours;