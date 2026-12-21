import type {Project} from "@/app/components/Project/Project";
import GameplayVideoBackground from "@/app/components/Presentation/GameplayVideoBackground";

type Props = {
    project: Project
    favoriteLabel: string
}

const ProjectSkyShowcase = ({project, favoriteLabel}: Props) => (
    <section className="project-sky-showcase" aria-labelledby="project-sky-title">
        <GameplayVideoBackground src={project.media} poster={null} />
        <div className="project-sky-showcase-content">
            <p className="project-sky-showcase-label">{favoriteLabel}</p>
            <h2 id="project-sky-title">{project.title}</h2>
            <p className="project-sky-showcase-description">{project.description}</p>
            <ul className="project-sky-showcase-skills">
                {project.skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
            </ul>
        </div>
    </section>
);

export default ProjectSkyShowcase;
