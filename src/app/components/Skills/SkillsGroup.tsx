import React from "react"
import Skill from "@/app/components/Skills/Skill";
import type { SkillProps } from "@/app/components/Skills/Skill";

type Props = {
    title: string;
    skills: SkillProps[];
    variant?: "tool" | "skill";
};

const SkillsGroups: React.FC<Props> = ({ title, skills, variant = "tool" }) => {
    return (
        <section className="skills-reference-group">
            <h4 className="skills-reference-title">{title}</h4>
            <div className={`skills-reference-items skills-reference-items-${variant}`}>
                {skills.map((skill) => (
                    <Skill key={skill.name} {...skill} variant={variant} />
                ))}
            </div>
        </section>
    );
};

export default SkillsGroups;