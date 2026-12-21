import React from "react"

type Props = React.PropsWithChildren<{
    text: string;
    highlightText: string,
    eyebrow?: string,
    level?: 1 | 2 | 3,
}>

const SectionHeader = ({ text, highlightText, eyebrow = "Portfolio / selected work", level = 2 }: Props) => {
    const Heading = level === 1 ? "h1" : level === 3 ? "h3" : "h2";

    return (
        <div className="section-heading">
            <span className="section-eyebrow">{eyebrow}</span>
            <Heading>
                {text}{" "}
                <span className="text-primary">{highlightText}</span>
            </Heading>
        </div>
    );
};

export default SectionHeader;