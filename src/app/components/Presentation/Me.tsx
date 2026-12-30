'use client'

import React from "react"
import Image from "next/image"
import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";
import SectionContainer from "@/app/components/Sections/SectionContainer";
import SectionHeader from "@/app/components/Sections/SectionHeader";
import Skills from "@/app/components/Skills/Skills";

const Me = () => {
    const {content, lang} = useLanguage();
    const t = content.me;
    const cvFile = lang === "fr"
        ? "/Downloadable/CV%20-%20Nathan%20Strady%20-%20FR.pdf"
        : "/Downloadable/CV%20-%20Nathan%20Strady%20-%20EN.pdf";
    const cvDownloadName = lang === "fr"
        ? "CV - Nathan Strady.pdf"
        : "Resume - Nathan Strady.pdf";

    return (
        <SectionContainer id="About" tone={1}>
            <div className="flex w-full flex-col gap-10">
                <Reveal initialY={20}>
                    <div className="about-panel">
                        <SectionHeader
                            text={content.ui.about}
                            highlightText=""
                        />
                        <div className="grid items-center gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
                            <div className="order-2 flex flex-col items-center gap-6 text-center md:order-1 md:items-start md:text-left">
                                <p className="max-w-3xl text-base leading-8 text-[var(--muted)] md:text-lg">
                                    {t.subtitle}
                                </p>
                                <div className="flex flex-wrap items-center gap-6">
                                    <a
                                        href={cvFile}
                                        download={cvDownloadName}
                                        className="cv-download-button font-bold underline"
                                    >
                                        {t.downloadCv}
                                    </a>
                                    <a
                                        href="mailto:nathan.strady.tra@gmail.com"
                                        className="font-bold text-[var(--primary)] underline underline-offset-[0.2em]"
                                    >
                                        {t.contactMe}
                                    </a>
                                </div>
                            </div>
                            <div className="order-1 mx-auto md:order-2">
                                <div className="relative h-48 w-48 overflow-hidden rounded-full md:h-56 md:w-56 lg:h-64 lg:w-64">
                                    <Image
                                        src="/images/ns_rubika.jpg"
                                        alt={t.photoAlt}
                                        width={2015}
                                        height={2224}
                                        quality={90}
                                        priority
                                        sizes="(max-width: 768px) 192px, (max-width: 1024px) 224px, 256px"
                                        className="h-full w-full object-cover object-[center_35%]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
                <Reveal initialY={20} delay={0.1}>
                    <div className="skills-panel">
                        <Skills />
                    </div>
                </Reveal>
            </div>
        </SectionContainer>
    )
}

export default Me;