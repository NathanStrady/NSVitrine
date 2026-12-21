import React from "react"

type Props = React.PropsWithChildren<{
    id: string
    tone: 1 | 2 | 3
}>

const SectionContainer: React.FC<Props> = ({ children, id, tone }) => {
    return (
        <section id={id} className={`section-backdrop section-backdrop-tone-${tone} w-full relative flex justify-center z-30`}>
            {children}
        </section>
    );
};

export default SectionContainer;