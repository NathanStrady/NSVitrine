import React from "react"
import CurrentProjectHero from "@/app/components/Presentation/CurrentProjectHero";
import Me from "@/app/components/Presentation/Me";
import Parcours from "@/app/components/Parcours/Parcours";
import ProjectIntro from "@/app/components/Project/Projects";

const Sections = () => {
    return (
        <main className="relative flex w-full flex-col">
            <CurrentProjectHero />
            <div className="mx-auto flex w-full max-w-[1920px] flex-col px-5 md:px-10 2xl:px-16">
                <ProjectIntro />
                <Parcours />
                <Me />
            </div>
        </main>
    )
}

export default Sections;