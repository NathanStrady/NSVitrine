'use client'

import ProjectPageTemplate from "@/app/components/Project/ProjectPageTemplate";
import {createProjectsData} from "@/app/components/Project/projectsData";
import {createSkills} from "@/app/components/Skills/skillCatalog";
import {useLanguage} from "@/contexts/MainProvider";

type Props = {
    slug: string
}

const ProjectDetailsPage = ({slug}: Props) => {
    const {content} = useLanguage();
    const skills = createSkills(content.skills);
    const projects = createProjectsData(content.projects, skills);
    const project = [...projects.featured, ...projects.misc].find((item) => item.slug === slug);

    if (!project) return null;

    return <ProjectPageTemplate project={project} />;
};

export default ProjectDetailsPage;
