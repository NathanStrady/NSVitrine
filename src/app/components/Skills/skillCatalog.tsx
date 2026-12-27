import type { SkillProps } from "@/app/components/Skills/Skill";
import type { Dictionary } from "@/content";

export const createSkills = (t: Dictionary["skills"]) => ({
    csharp: { icon: "/icons/csharp-icon.svg", name: "C#" },
    cpp: { icon: "/icons/cpp-icon.png", name: "C++" },
    ui: { icon: "/icons/tap-svgrepo-com.svg", name: "UI" },
    blueprints: { icon: "/icons/blueprint-svgrepo-com.svg", name: "Blueprints" },
    threeC: { icon: "/icons/gamepad.svg", name: t.gameplay3C },
    systemArchitecture: { icon: "/icons/architecture.svg", name: t.systemArchitecture },
    debugging: { icon: "/icons/debug-svgrepo-com.svg", name: t.debugging },
    integration: { icon: "/icons/integration-testing-svgrepo-com.svg", name: t.integration },
    toolProgramming: { icon: "/icons/gear.svg", name: t.toolProgramming },

    teamwork: { icon: "/icons/teamwork-icon.svg", name: t.teamwork },
    fastLearner: { icon: "/icons/fast-learner-icon.png", name: t.fastLearner },
    autonomy: { icon: "/icons/autonomy-icon.png", name: t.autonomy },
    curious: { icon: "/icons/curious.png", name: t.curious },
    flexible: {
        icon: "/icons/la-flexibilite.png",
        name: t.flexible,
    },
    unity: { icon: "/icons/unity-icon.svg", name: "Unity" },
    unreal: {
        icon: "/icons/unreal-engine.svg",
        iconOnDark: "/icons/unreal-engine-dark.svg",
        name: "Unreal Engine",
    },
    git: { icon: "/icons/git-vcs-color.svg", name: "Git" },
    perforce: { icon: "/icons/Logo-perforce-icon-reg.svg", name: "Perforce" },
    rider: { icon: "/icons/ryder-icon.svg", name: "Rider" },
    visualStudio: { icon: "/icons/visual-icon.svg", name: "Visual Studio" },
    webstorm: { icon: "/icons/webstorm-icon.svg", name: "WebStorm" },

    vue: { icon: "/icons/vuejs-icon.svg", name: "Vue.js" },
    javascript: { icon: "/icons/javascript-icon.svg", name: "JavaScript" },
    sql: { icon: "/icons/sql-icon.svg", name: "SQL" },
    typescript: { icon: "/icons/typescript-icon.svg", name: "TypeScript" },
    nextjs: { icon: "/icons/nextjs-icon.svg", name: "Next.js" },
} satisfies Record<string, SkillProps>);
