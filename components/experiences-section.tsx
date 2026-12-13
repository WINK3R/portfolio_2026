import Image from "next/image";
import Link from "next/link";
import { JourneyDetailLink } from "@/components/journey-detail-link";

export type Experience = {
  slug: string;
  title: string;
  period: string;
  timelineOrder: number;
  role: string;
  place: string;
  website: string;
  logo: {
    src: string;
    alt: string;
  };
  status: string;
  responsibility: string;
  missions: string;
  duration: string;
  image: string;
  taskBadges: string[];
  skillLinks: {
    label: string;
    href: string;
  }[];
};

export const experiences: Experience[] = [
  {
    slug: "cikaba",
    title: "Développeur web",
    period: "Septembre 2023 – décembre 2026",
    timelineOrder: 4,
    role: "3e année de BUT, puis mastère ISCOD",
    place: "Cikaba",
    website: "https://www.cikaba.com/",
    logo: {
      src: "/images/experiences/cikaba-logo.png",
      alt: "Logo Cikaba",
    },
    status: "Alternance",
    responsibility: "Développement et contribution produit",
    missions:
      "Alternance commencée pendant ma troisième année de BUT et poursuivie en mastère, au sein de l'équipe produit d'une entreprise qui digitalise les processus QHSE. J'y développe le front-end des applications, avec les développeurs et l'équipe marketing, et je participe à l'amélioration des méthodes et des outils de l'équipe. Je poursuivrai chez Cikaba en CDI à la fin de mon alternance.",
    duration: "3 ans",
    image: "/images/experiences/cikaba-banner.jpg",
    taskBadges: [
      "Digitalisation des processus QHSE",
      "Maquettage",
      "Intégration front-end",
      "SSO",
      "Scrum et CI/CD",
    ],
    skillLinks: [
      { label: "Front-end", href: "/competences/front-end" },
      { label: "Back-end", href: "/competences/back-end" },
      { label: "Design UI/UX", href: "/competences/design-ui-ux" },
      {
        label: "Déploiement & DevOps",
        href: "/competences/deploiement-devops",
      },
      {
        label: "Architecture logicielle",
        href: "/competences/architecture-logicielle",
      },
      { label: "Méthodes agiles", href: "/competences/methodes-agiles" },
      { label: "Adaptabilité", href: "/competences/adaptabilite" },
      { label: "Autonomie", href: "/competences/autonomie" },
      { label: "Travail en équipe", href: "/competences/travail-en-equipe" },
      {
        label: "Résolution de problèmes",
        href: "/competences/resolution-de-problemes",
      },
    ],
  },
  {
    slug: "inrae",
    title: "Développeur full-stack",
    period: "2023",
    timelineOrder: 3,
    role: "2e année de BUT",
    place: "INRAE",
    website: "https://www.inrae.fr/",
    logo: {
      src: "/images/experiences/inrae-logo.png",
      alt: "Logo INRAE",
    },
    status: "Stage, puis CDD",
    responsibility: "Conception et développement",
    missions:
      "J'ai participé au développement d'un jeu sérieux autour de la santé des jeunes et de leur alimentation, avec une attention portée à la pédagogie, au parcours utilisateur et à la clarté des interactions. J'ai ensuite été recruté en CDD afin de réaliser la version mobile avec Flutter.",
    duration: "3 mois",
    image: "/images/experiences/inrae-banner.jpg",
    taskBadges: [
      "Conception MVC",
      "PHP",
      "PostgreSQL",
      "Maquettage",
      "Flutter",
    ],
    skillLinks: [
      { label: "Front-end", href: "/competences/front-end" },
      { label: "Design UI/UX", href: "/competences/design-ui-ux" },
      {
        label: "Résolution de problèmes",
        href: "/competences/resolution-de-problemes",
      },
    ],
  },
];

function ExperienceBadges({
  title,
  badges,
}: Readonly<{
  title: string;
  badges: string[];
}>) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/42">
        {title}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {badges.map((badge) => (
          <span
            key={badge}
            className="rounded-full bg-black/[0.04] px-3 py-1.5 text-xs font-semibold text-black/72 ring-1 ring-black/8"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}

function ExperienceLinks({
  title,
  links,
}: Readonly<{
  title: string;
  links: Experience["skillLinks"];
}>) {
  if (links.length === 0) {
    return null;
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/42">
        {title}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full bg-black/[0.04] px-3 py-1.5 text-xs font-semibold text-black/72 ring-1 ring-black/8 transition hover:bg-black/[0.08] focus-visible:bg-black/[0.08] focus-visible:outline-none"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function ExperienceCard({
  experience,
}: Readonly<{ experience: Experience }>) {
  return (
    <article className="overflow-hidden rounded-[22px] bg-white p-2 shadow-xl shadow-black/5 ring-1 ring-black/6 sm:rounded-[28px] sm:p-3">
      <div className="grid gap-6 lg:grid-cols-[0.42fr_0.58fr] lg:items-stretch">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] border border-black/10 sm:rounded-[22px] lg:h-full lg:min-h-72 lg:aspect-auto">
            <Image
              src={experience.image}
              alt={`Illustration de mon expérience chez ${experience.place}`}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 480px, 100vw"
            />
            <a
              href={experience.website}
              target="_blank"
              rel="noreferrer"
              aria-label={`Site officiel ${experience.place}`}
              className="absolute left-4 top-4 rounded-2xl bg-white px-3 shadow-lg shadow-black/10 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <Image
                src={experience.logo.src}
                alt={experience.logo.alt}
                width={128}
                height={64}
                className="h-14 w-24 object-contain"
              />
            </a>
          </div>
        </div>

        <div className="rounded-[18px] bg-black/[0.03] p-4 sm:rounded-[22px] sm:p-7">
          <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-black/42">
            <span>{experience.status}</span>
            <span aria-hidden="true">/</span>
            <span>{experience.responsibility}</span>
          </div>
          <h4 className="mt-4 text-2xl font-semibold tracking-[-0.05em] text-black sm:text-3xl">
            {experience.title}
          </h4>
          <p className="mt-2 text-sm font-semibold text-black/48">
            {experience.place} · {experience.role}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-black/58">
            {experience.missions}
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <ExperienceBadges title="Tâches" badges={experience.taskBadges} />
            <ExperienceLinks
              title="Compétences"
              links={experience.skillLinks}
            />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
            <p className="font-semibold text-black">
              {experience.period}
              <span className="font-normal text-black/60">
                {" "}
                ({experience.duration})
              </span>
            </p>
            <JourneyDetailLink
              href={`/parcours/${experience.slug}`}
              label={experience.place}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export function ExperiencesSection() {
  return (
    <section
      id="experiences"
      className="mx-auto w-full max-w-7xl px-6 pb-16 pt-2 sm:px-10 lg:px-16 lg:pb-32"
    >
      <h2 className="text-center text-3xl font-semibold tracking-[-0.05em] text-black sm:text-5xl lg:text-6xl">
        Mes expériences
      </h2>

      <div className="mt-12 space-y-5">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.slug} experience={experience} />
        ))}
      </div>
    </section>
  );
}
