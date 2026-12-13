import {
  ExperienceCard,
  experiences,
  type Experience,
} from "@/components/experiences-section";
import {
  FormationTile,
  formations,
  type Formation,
} from "@/components/formations-section";

type JourneyItem =
  | { type: "experience"; content: Experience }
  | { type: "formation"; content: Formation }
  | { type: "certification"; content: Certification };

type Certification = {
  slug: string;
  title: string;
  period: string;
  score: string;
  level: string;
  timelineOrder: number;
  description: string;
};

const certifications: Certification[] = [
  {
    slug: "toeic",
    title: "TOEIC",
    period: "2024",
    score: "830 / 990",
    level: "Niveau B2",
    timelineOrder: 3.5,
    description:
      "Un test d'anglais professionnel. Cette langue me sert chaque jour pour lire la documentation technique et suivre l'évolution des outils que j'utilise.",
  },
];

const itemStyles = {
  experience: {
    label: "Expérience professionnelle",
    marker: "rounded-full bg-black",
  },
  formation: {
    label: "Formation",
    marker: "rounded-[5px] border-[3px] border-[#FF004D] bg-white",
  },
  certification: {
    label: "Certification",
    marker: "rotate-45 rounded-[4px] bg-[#FF004D]",
  },
};

const journeyItems: JourneyItem[] = [
  ...experiences.map((experience) => ({
    type: "experience" as const,
    content: experience,
  })),
  ...formations.map((formation) => ({
    type: "formation" as const,
    content: formation,
  })),
  ...certifications.map((certification) => ({
    type: "certification" as const,
    content: certification,
  })),
].sort((first, second) => {
  return second.content.timelineOrder - first.content.timelineOrder;
});

export function JourneyLegend() {
  return (
    <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-black/60">
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 ring-1 ring-black/8">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-black" />
        Expérience
      </span>
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 ring-1 ring-black/8">
        <span
          aria-hidden="true"
          className="size-2.5 rounded-[3px] border-2 border-[#FF004D] bg-white"
        />
        Formation
      </span>
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 ring-1 ring-black/8">
        <span
          aria-hidden="true"
          className="size-2.5 rotate-45 rounded-[2px] bg-[#FF004D]"
        />
        Certification
      </span>
    </div>
  );
}

function CertificationCard({
  certification,
}: Readonly<{ certification: Certification }>) {
  return (
    <article className="rounded-[28px] bg-white p-5 shadow-xl shadow-black/6 ring-1 ring-black/8 sm:p-7">
      <span className="inline-block rounded-full bg-black px-3 py-1.5 text-xs font-semibold tracking-[0.14em] text-white">
        {certification.period}
      </span>
      <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 className="text-2xl font-semibold tracking-[-0.05em] text-black">
          {certification.title}
        </h3>
        <p className="font-semibold text-black/70">
          {certification.score} · {certification.level}
        </p>
      </div>
      <p className="mt-3 max-w-[68ch] leading-7 text-black/60">
        {certification.description}
      </p>
    </article>
  );
}

export function JourneyTimeline() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-[7px] top-8 w-px bg-black/12 sm:left-[11px]"
      />
      <ol className="space-y-7 sm:space-y-9">
        {journeyItems.map((item) => {
          const style = itemStyles[item.type];

          return (
            <li
              key={item.content.slug}
              id={item.content.slug}
              className="relative scroll-mt-28 pl-8 sm:pl-12"
            >
              <span
                aria-hidden="true"
                className={`absolute left-0 top-8 z-10 size-4 ring-4 ring-white sm:left-1 sm:size-5 ${style.marker}`}
              />
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-black/60">
                {style.label}
              </p>
              {item.type === "experience" ? (
                <ExperienceCard experience={item.content} />
              ) : null}
              {item.type === "formation" ? (
                <FormationTile formation={item.content} timeline />
              ) : null}
              {item.type === "certification" ? (
                <CertificationCard certification={item.content} />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function JourneySection() {
  return (
    <section
      id="parcours"
      className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-2 sm:px-10 lg:px-16 lg:pb-32"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-black/36">
          Formation & expérience
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-black sm:text-5xl lg:text-6xl">
          Mon parcours
        </h2>
        <p className="mt-5 text-base leading-7 text-black/52 sm:text-lg">
          Mes étapes les plus récentes en premier, de la formation aux
          expériences qui ont façonné mon profil.
        </p>
      </div>

      <div className="mb-10 mt-12 flex justify-center">
        <JourneyLegend />
      </div>
      <JourneyTimeline />
    </section>
  );
}
