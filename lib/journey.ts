import baccalaureat from "@/data/parcours/baccalaureat.json";
import butInformatique from "@/data/parcours/but-informatique.json";
import cikaba from "@/data/parcours/cikaba.json";
import inrae from "@/data/parcours/inrae.json";
import mastereIscod from "@/data/parcours/mastere-iscod.json";
import { experiences } from "@/components/experiences-section";
import { formations } from "@/components/formations-section";
import type { TextBlock } from "@/lib/content";

type JourneyDetails = {
  slug: string;
  facts: { label: string; value: string }[];
  sections: {
    id: string;
    title: string;
    layout?: "steps";
    blocks: TextBlock[];
  }[];
  proofs: { title: string; description: string; href: string }[];
  projects: string[];
};

const details = [
  cikaba,
  inrae,
  mastereIscod,
  butInformatique,
  baccalaureat,
] as JourneyDetails[];

function getDetails(slug: string) {
  const found = details.find((item) => item.slug === slug);

  if (!found) {
    throw new Error(`Aucun détail de parcours pour « ${slug} »`);
  }

  return found;
}

/** Les étapes qui ont une page dédiée, de la plus récente à la plus ancienne. */
export const journeyPages = [
  ...experiences.map((experience) => ({
    ...getDetails(experience.slug),
    category: "Expérience professionnelle",
    title: experience.title,
    place: experience.place,
    period: `${experience.period} (${experience.duration})`,
    summary: experience.missions,
    logo: experience.logo.src,
    website: experience.website,
    skillLinks: experience.skillLinks,
    timelineOrder: experience.timelineOrder,
  })),
  ...formations.map((formation) => ({
    ...getDetails(formation.slug),
    category: "Formation",
    title: formation.title,
    place: formation.school,
    period: formation.period,
    summary: formation.description,
    logo: formation.logo,
    website: formation.website,
    skillLinks: [],
    timelineOrder: formation.timelineOrder,
  })),
].sort((first, second) => second.timelineOrder - first.timelineOrder);

export function getJourneyPage(slug: string) {
  return journeyPages.find((page) => page.slug === slug);
}
