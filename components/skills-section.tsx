import Link from "next/link";
import { SkillIcon } from "@/components/skill-icon";
import { SkillRating } from "@/components/skill-rating";
import { nonTechnicalSkills, technicalSkills, type Skill } from "@/lib/skills";

type SkillCardProps = {
  skill: Skill;
};

function SkillCard({ skill }: Readonly<SkillCardProps>) {
  return (
    <Link
      href={`/competences/${skill.slug}`}
      className="group block rounded-[28px] bg-white p-4 ring-1 ring-black/10 shadow-xl shadow-black/5 transition hover:-translate-y-1 hover:shadow-[0_26px_60px_rgba(0,0,0,0.1)] sm:p-5"
    >
      <article>
        <div className="flex gap-4">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white transition group-hover:scale-105"
            style={{ backgroundColor: skill.accentColor }}
          >
            <SkillIcon name={skill.icon} className="size-7" />
          </div>
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold leading-[1.02] tracking-[-0.04em] text-black">
              {skill.title}
            </h3>
            <SkillRating
              level={skill.level}
              color={skill.accentColor}
              className="mt-2"
            />
            <p className="mt-2 text-sm leading-5 text-black/38">
              {skill.description}
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}

export function SkillsSection({
  headingLevel: Heading = "h2",
}: Readonly<{ headingLevel?: "h1" | "h2" }>) {
  const GroupHeading = Heading === "h1" ? "h2" : "h3";

  return (
    <section
      id="skills"
      className="mt-4 py-14 text-white sm:mt-10 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
        <Heading className="text-center text-3xl font-semibold tracking-[-0.05em] text-black sm:text-5xl lg:text-6xl">
          Mes compétences
        </Heading>
        <div className="mt-6 flex justify-center">
          <Link
            href="/competences/matrice"
            className="group inline-flex items-center gap-3 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-black/12 transition hover:-translate-y-0.5 hover:bg-black/82 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            Voir ma matrice de compétences
            <svg
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
        </div>

        <div className="mt-14">
          <GroupHeading className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-black sm:text-4xl">
            Compétences techniques
          </GroupHeading>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {technicalSkills.map((skill) => (
              <SkillCard key={skill.slug} skill={skill} />
            ))}
          </div>
        </div>

        <div className="mt-14">
          <GroupHeading className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-black sm:text-4xl">
            Compétences humaines
          </GroupHeading>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {nonTechnicalSkills.map((skill) => (
              <SkillCard key={skill.slug} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
