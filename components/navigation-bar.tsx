import { experiences } from "@/components/experiences-section";
import { formations } from "@/components/formations-section";
import {
  NavigationMenu,
  type NavigationItem,
} from "@/components/navigation-menu";
import { allProjects } from "@/lib/projects";
import { nonTechnicalSkills, technicalSkills, type Skill } from "@/lib/skills";

const toSkillLink = (skill: Skill) => ({
  label: skill.title,
  href: `/competences/${skill.slug}`,
});

const items: NavigationItem[] = [
  { label: "À propos", href: "/about" },
  {
    label: "Compétences",
    href: "/competences",
    groups: [
      {
        title: "Compétences techniques",
        links: technicalSkills.map(toSkillLink),
      },
      {
        title: "Compétences humaines",
        links: nonTechnicalSkills.map(toSkillLink),
      },
    ],
    footerLink: {
      label: "Voir ma matrice de compétences",
      href: "/competences/matrice",
    },
  },
  {
    label: "Réalisations",
    href: "/projects",
    groups: [
      {
        title: "Mes réalisations",
        links: allProjects.map((project) => ({
          label: project.title,
          href: `/projects/${project.slug}`,
          icon: project.icon,
        })),
      },
    ],
  },
  {
    label: "Parcours",
    href: "/parcours",
    groups: [
      {
        title: "Expériences",
        links: experiences.map((experience) => ({
          label: experience.place,
          href: `/parcours#${experience.slug}`,
        })),
      },
      {
        title: "Formations",
        links: [...formations]
          .sort((first, second) => second.timelineOrder - first.timelineOrder)
          .map((formation) => ({
            label: formation.title,
            href: `/parcours#${formation.slug}`,
          })),
      },
    ],
  },
];

export function NavigationBar() {
  return <NavigationMenu items={items} />;
}
