import React from "react"
import Me from "@/app/components/Presentation/Me";
import Parcours from "@/app/components/Parcours/Parcours";
import ProjectIntro from "@/app/components/Project/Projects";
import Skills from "@/app/components/Skills/Skills";

const Sections = () => {
    return (
        <main className="relative mx-auto flex w-full max-w-[1720px] flex-col gap-14 px-5 pb-24 pt-32 md:gap-20 md:px-12 md:pb-36 md:pt-40 2xl:px-20">
            <Me />
            <Skills />
            <Parcours />
            <ProjectIntro />
        </main>
    )
}

export default Sections;