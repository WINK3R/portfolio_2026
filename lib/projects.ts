import canap from "@/data/projects/canap.json";
import gliint from "@/data/projects/gliint.json";
import justmusic from "@/data/projects/justmusic.json";
import plyo from "@/data/projects/plyo.json";
import sfhelper from "@/data/projects/sfhelper.json";
import squad from "@/data/projects/squad.json";
import type { TextBlock } from "@/lib/content";

export type ProjectSkillLink = {
  label: string;
  href: string;
};

/** Ce qui existe vraiment, ce qui a été vérifié et ce qui reste à faire. */
export type ProjectStatus = {
  done: string[];
  checked: string[];
  next: string[];
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  coverImage: string;
  /** Vidéo affichée à la place de coverImage sur les cartes, si elle existe. */
  coverVideo?: string;
  coverVideoPoster?: string;
  /** Visuel de l'en-tête de la fiche, à la place de coverImage (affiché en entier). */
  headerImage?: { src: string; width: number; height: number };
  logo: string;
  /** Logo recadré sans marge, pour les petits formats. */
  icon: string;
  screenshotDisplay?: "desktop" | "phone";
  screenshots?: string[];
  videos?: {
    src: string;
    poster?: string;
    title: string;
    caption: string;
    /** Texte affiché à côté de la vidéo ; à défaut, la légende. */
    description?: string;
  }[];
  primaryResource?: {
    label: string;
    href: string;
  };
  secondaryResource?: {
    label: string;
    href: string;
  };
  screenPlaceholders: number;
  status: "detailled" | "placeholder";
  facts: { label: string; value: string }[];
  currentStatus?: ProjectStatus;
  sections: {
    presentation: TextBlock[];
    objectives: TextBlock[];
    steps: TextBlock[];
    actors: TextBlock[];
    results: TextBlock[];
    aftermath: TextBlock[];
    criticalView: TextBlock[];
  };
  stack: string[];
  skills: ProjectSkillLink[];
};

// Cet ordre est celui du menu, des listes et de la navigation entre fiches.
export const allProjects = [
  plyo,
  gliint,
  justmusic,
  canap,
  squad,
  sfhelper,
] as Project[];

export function getProjectBySlug(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}
