import React from "react"
import CurrentProjectHero from "@/app/components/Presentation/CurrentProjectHero";
import Me from "@/app/components/Presentation/Me";
import Parcours from "@/app/components/Parcours/Parcours";
import ProjectIntro from "@/app/components/Project/Projects";

const Sections = () => {
    return (
        <main className="relative mx-auto flex w-full max-w-[1920px] flex-col px-5 pt-32 md:px-10 md:pt-40 2xl:px-16">
            <CurrentProjectHero />
            <ProjectIntro />
            <Parcours />
            <Me />
        </main>
    )
}

export default Sections;