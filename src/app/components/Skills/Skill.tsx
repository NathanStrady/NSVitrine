import React from "react"
import Image from "next/image"

export type SkillProps = {
    icon?: string;
    iconOnDark?: string;
    name: string;
};

type Props = SkillProps & {
    variant?: "tool" | "skill" | "tag";
};

const Skill = ({icon, name, variant = "tag"}: Props) => {
    return (
        <div className={`portfolio-skill-item portfolio-skill-item-${variant}${icon ? "" : " portfolio-skill-item-text-only"}`}>
            {icon && <Image src={icon} alt="" width={30} height={30} className="portfolio-skill-icon" />}
            <span>{name}</span>
        </div>
    );
};

export default Skill;