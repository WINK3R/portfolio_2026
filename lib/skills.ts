import skills from "@/data/skills.json";

type RelatedItem = {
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

type SkillStory = {
  title: string;
  paragraphs: string[];
  illustration?: SkillIllustration;
  resultImages?: SkillIllustration[];
  resultCarousel?: {
    title: string;
    images: SkillIllustration[];
  };
  result?: string;
  valueAdded?: string;
  relatedItems?: RelatedItem[];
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
    definition: string[];
    proof: {
      intro: string | string[];
      stories: SkillStory[];
      closing: string[];
    };
    selfReview: string[];
    growth: string[];
  };
  relatedProjects: RelatedItem[];
};

const allSkills = skills as Skill[];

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
