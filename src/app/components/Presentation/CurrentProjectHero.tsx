'use client'

import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";

const CurrentProjectHero = () => {
    const {content} = useLanguage();
    const influences = content.me.influences;

    return (
        <section
            id="Home"
            className="section-backdrop section-backdrop-tone-1 current-project-hero relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12"
        >
            <div className="hero-introduction flex flex-col items-center gap-5 text-center">
                <Reveal initialY={20} delay={0.1}>
                    <h1 className="whitespace-nowrap text-[clamp(2rem,5.5vw,5.5rem)] font-bold leading-none tracking-tight text-[var(--foreground)]">
                        {content.me.fullName}
                    </h1>
                </Reveal>
                <Reveal initialY={20}>
                    <p className="hero-role text-xl font-semibold sm:text-2xl lg:text-3xl">
                        {content.me.role}
                    </p>
                </Reveal>
                <Reveal initialY={20} delay={0.1}>
                    <p className="hero-intro">{content.me.heroIntro}</p>
                </Reveal>
            </div>

            <Reveal initialY={20} delay={0.15}>
                <section className="influence-board" aria-labelledby="influence-board-title">
                    <p className="influence-board-index">01 / 02</p>
                    <h2 id="influence-board-title">{influences.title}</h2>
                    <div className="influence-groups">
                        <div className="influence-group">
                            <h3>{influences.tacticalTitle}</h3>
                            <ul>
                                {influences.tacticalGames.map((game) => <li key={game}>{game}</li>)}
                            </ul>
                        </div>
                        <div className="influence-group">
                            <h3>{influences.jrpgTitle}</h3>
                            <ul>
                                {influences.jrpgGames.map((game) => <li key={game}>{game}</li>)}
                            </ul>
                        </div>
                    </div>
                </section>
            </Reveal>
        </section>
    );
};

export default CurrentProjectHero;
