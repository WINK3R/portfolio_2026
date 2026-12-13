import adaptabilite from "@/data/skills/adaptabilite.json";
import architectureLogicielle from "@/data/skills/architecture-logicielle.json";
import autonomie from "@/data/skills/autonomie.json";
import backEnd from "@/data/skills/back-end.json";
import deploiementDevops from "@/data/skills/deploiement-devops.json";
import designUiUx from "@/data/skills/design-ui-ux.json";
import frontEnd from "@/data/skills/front-end.json";
import methodesAgiles from "@/data/skills/methodes-agiles.json";
import resolutionDeProblemes from "@/data/skills/resolution-de-problemes.json";
import travailEnEquipe from "@/data/skills/travail-en-equipe.json";
import type { TextBlock } from "@/lib/content";

export type RelatedItem = {
  label: string;
  href?: string;
};

export type SkillIllustration = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

/** Une suite d'étapes affichée sous forme de schéma. */
export type SkillDiagram = {
  title: string;
  steps: { title: string; text: string }[];
  caption?: string;
};

export type SkillCodeExcerpt = {
  title: string;
  source: string;
  lines: string[];
  explanation: string[];
};

export type SkillStory = {
  title: string;
  blocks: TextBlock[];
  illustration?: SkillIllustration;
  diagram?: SkillDiagram;
  codeExcerpts?: SkillCodeExcerpt[];
  resultImages?: SkillIllustration[];
  resultCarousel?: {
    title: string;
    images: SkillIllustration[];
  };
  result?: string[];
  valueAdded?: string[];
  relatedItems?: RelatedItem[];
};

export type SkillNews = {
  title: string;
  date: string;
  source: { label: string; href: string };
  summary: string[];
  link: string[];
};

export type SkillPlan = {
  targetLevel: SkillLevel;
  horizon: string;
  steps: {
    label: string;
    text: string;
    resource?: { label: string; href: string };
  }[];
};

export type SkillIconName =
  | "CodeBracketIcon"
  | "ServerStackIcon"
  | "PaintBrushIcon"
  | "RocketLaunchIcon"
  | "Square3Stack3DIcon"
  | "PresentationChartLineIcon"
  | "ArrowsPointingOutIcon"
  | "BoltIcon"
  | "UsersIcon"
  | "LightBulbIcon";

export type SkillLevel = 1 | 1.5 | 2 | 2.5 | 3 | 3.5 | 4 | 4.5 | 5;

export type Skill = {
  slug: string;
  category: "technique" | "non-technique";
  title: string;
  description: string;
  level: SkillLevel;
  accentColor: string;
  icon: SkillIconName;
  heroImage: string;
  galleryImage: string;
  sections: {
    definition: TextBlock[];
    news: SkillNews;
    proof: {
      intro: TextBlock[];
      stories: SkillStory[];
      closing: TextBlock[];
    };
    selfReview: TextBlock[];
    growth: TextBlock[];
    plan: SkillPlan;
  };
  relatedProjects: RelatedItem[];
};

// Cet ordre est celui du menu, des listes et de la navigation entre fiches.
const allSkills = [
  frontEnd,
  backEnd,
  designUiUx,
  deploiementDevops,
  architectureLogicielle,
  methodesAgiles,
  adaptabilite,
  autonomie,
  travailEnEquipe,
  resolutionDeProblemes,
] as Skill[];

export { allSkills };

export const technicalSkills = allSkills.filter(
  (skill) => skill.category === "technique",
);

export const nonTechnicalSkills = allSkills.filter(
  (skill) => skill.category === "non-technique",
);

export function getSkillBySlug(slug: string) {
  return allSkills.find((skill) => skill.slug === slug);
}
