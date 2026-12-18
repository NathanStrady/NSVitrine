'use client'

import React from "react"
import Image from "next/image"
import {madeWith} from "./madeWith"
import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";

const Me = () => {
    const {content} = useLanguage();
    const t = content.me;

    return (
        <section id="Home" className="relative z-20 mx-auto grid w-full items-center gap-12 md:grid-cols-[1.25fr_0.75fr] md:gap-16">
            <div className="order-2 flex flex-col items-center gap-6 md:order-1 md:items-start">
                <Reveal initialX={-25}>
                    <p className="hero-eyebrow text-center md:text-left">Game programmer · Unreal Engine</p>
                </Reveal>
                <Reveal initialX={-25}>
                    <h1 className="max-w-3xl text-center text-[2.4rem] font-bold leading-[1.08] tracking-[-0.055em] md:text-left md:text-6xl lg:text-7xl">
                        {t.titleIntro}{" "}
                        <span className="text-primary">{t.titleHighlight}</span>
                        <span className="text-primary">.</span>
                    </h1>
                </Reveal>
                <Reveal initialX={-40} delay={0.2}>
                    <p className="max-w-2xl text-center text-base leading-7 text-[var(--muted)] md:text-left md:text-lg">
                        {t.subtitle}
                    </p>
                </Reveal>
                <Reveal delay={0.35}>
                    <div className="flex flex-wrap justify-center gap-3 md:justify-start">
                        <a href="#Projets" className="infos-button">
                            {content.ui.actions.exploreProjects}
                            <span aria-hidden="true">↘</span>
                        </a>
                        <a
                            className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] bg-white/[0.03] px-4 py-3 text-base font-semibold transition-colors hover:border-primary/50 hover:bg-white/[0.06] md:text-lg"
                            href="https://github.com/NathanStrady/NSVitrine/tree/main"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t.sourceCode}
                            <Image src="/icons/github-outline-fill-icon.svg" alt="" width={22} height={22} />
                        </a>
                    </div>
                </Reveal>
                <div className="w-full border-t border-[var(--line)] pt-5">
                    <Reveal delay={0.5}>
                        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:justify-start">
                            <span className="w-full text-center text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted)] md:w-auto md:text-left">
                                {t.madeWithTitle}
                            </span>
                            {madeWith.map((item) => (
                                <Image
                                    key={item.src}
                                    src={item.src}
                                    alt=""
                                    width={28}
                                    height={28}
                                    className="h-7 w-7 opacity-60 transition-opacity hover:opacity-100"
                                />
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>

            <div className="order-1 mx-auto md:order-2">
                <Reveal delay={0.5}>
                    <div className="relative h-[220px] w-[220px] transition-transform duration-500 hover:scale-[1.03] md:h-[320px] md:w-[320px] lg:h-[390px] lg:w-[390px]">
                        <div className="hero-frame" />
                        <Image
                            src="/profile_card_circle.png"
                            alt=""
                            width={390}
                            height={390}
                            priority
                            className="absolute inset-[-12px] -z-10 h-[calc(100%+24px)] w-[calc(100%+24px)] object-contain opacity-75"
                        />
                        <Image
                            src="/images/ns_rubika.jpg"
                            alt={t.photoAlt}
                            width={390}
                            height={390}
                            priority
                            className="relative h-full w-full rounded-full border border-white/10 object-cover p-2"
                        />
                    </div>
                </Reveal>
            </div>
        </section>
    )
}

export default Me;