import React from "react"

type Props = React.PropsWithChildren<{
    text: string;
    highlightText: string,
    eyebrow?: string,
}>

const SectionHeader = ({ text, highlightText, eyebrow = "Portfolio / selected work" }: Props) => {
    return (
        <div className="section-heading">
            <span className="section-eyebrow">{eyebrow}</span>
            <h2>
                {text}{" "}
                <span className="text-primary">{highlightText}</span>
            </h2>
        </div>
    );
};

export default SectionHeader;