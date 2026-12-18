import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import {
  DetailSection,
  getNeighbours,
  PreviousNext,
  RelatedCards,
  StepBlocks,
  TextBlocks,
} from "@/components/detail-page";
import { NavigationBar } from "@/components/navigation-bar";
import { PageSummary } from "@/components/page-summary";
import { SkillIcon } from "@/components/skill-icon";
import { getJourneyPage, journeyPages } from "@/lib/journey";
import { getProjectBySlug } from "@/lib/projects";
import { getSkillBySlug } from "@/lib/skills";

type JourneyDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return journeyPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: JourneyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getJourneyPage(slug);

  if (!page) {
    return { title: "Étape introuvable" };
  }

  return {
    title: `${page.title}, ${page.place} | Lucas Delanier`,
    description: page.summary,
  };
}

export default async function JourneyDetailPage({
  params,
}: JourneyDetailPageProps) {
  const { slug } = await params;
  const page = getJourneyPage(slug);

  if (!page) {
    notFound();
  }

  const { previous, next } = getNeighbours(journeyPages, page);
  const projects = page.projects.flatMap((projectSlug) => {
    const project = getProjectBySlug(projectSlug);

    return project
      ? [
          {
            title: project.title,
            description: project.subtitle,
            href: `/projects/${project.slug}`,
            image: project.logo,
          },
        ]
      : [];
  });
  const skills = page.skillLinks.map((link) => {
    const skill = getSkillBySlug(link.href.replace("/competences/", ""));

    return {
      title: skill?.title ?? link.label,
      description: skill?.description,
      href: link.href,
      icon: skill ? (
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-xl text-white"
          style={{ backgroundColor: skill.accentColor }}
        >
          <SkillIcon name={skill.icon} className="size-6" />
        </span>
      ) : undefined,
    };
  });
  const linkedSections = [
    { id: "preuves", title: "Pour aller plus loin", items: page.proofs },
    { id: "realisations", title: "Réalisations liées", items: projects },
    { id: "competences", title: "Compétences liées", items: skills },
  ].filter(({ items }) => items.length > 0);

  return (
    <main className="min-h-screen bg-neutral-50 text-black">
      <NavigationBar />

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 pt-4 sm:px-10 lg:px-12 lg:pb-24 lg:pt-6">
        <article className="overflow-clip rounded-[24px] bg-white px-5 py-7 shadow-[0_28px_80px_rgba(0,0,0,0.08)] ring-1 ring-black/6 sm:rounded-[36px] sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <header>
            <div className="flex flex-wrap items-center justify-between gap-5">
              <Image
                src={page.logo}
                alt={`Logo ${page.place}`}
                width={320}
                height={160}
                loading="eager"
                className="h-16 w-auto max-w-44 object-contain object-left sm:h-20"
              />
              <a
                href={page.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black ring-1 ring-black/15 transition hover:ring-black/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Site officiel
                <span className="sr-only"> de {page.place}</span>
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </div>
            <p className="mt-8 text-sm font-semibold text-black/60">
              {page.category} · {page.period}
            </p>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.06em] text-black sm:text-5xl lg:text-6xl">
              {page.title}
            </h1>
            <p className="mt-3 text-xl font-semibold text-black/70">
              {page.place}
            </p>
            <p className="mt-6 max-w-[68ch] text-pretty text-lg leading-8 text-black/70">
              {page.summary}
            </p>
          </header>

          <dl className="mt-8 grid gap-5 rounded-[22px] bg-neutral-50 p-4 sm:grid-cols-2 sm:rounded-[28px] sm:p-6 lg:grid-cols-4">
            {page.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-black/60">{fact.label}</dt>
                <dd className="mt-1 font-semibold leading-6 text-black">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-14 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
            <div>
              <PageSummary
                items={[...page.sections, ...linkedSections].map(
                  ({ id, title }) => ({ id, label: title }),
                )}
              />
            </div>
            <div className="space-y-14">
              {page.sections.map(({ id, title, layout, blocks }) => (
                <DetailSection key={id} id={id} title={title}>
                  {layout === "steps" ? (
                    <StepBlocks blocks={blocks} />
                  ) : (
                    <TextBlocks blocks={blocks} />
                  )}
                </DetailSection>
              ))}
              {linkedSections.map(({ id, title, items }) => (
                <DetailSection key={id} id={id} title={title}>
                  <RelatedCards items={items} />
                </DetailSection>
              ))}
            </div>
          </div>
        </article>

        <PreviousNext
          label="Autres étapes du parcours"
          previous={{
            title: previous.place,
            href: `/parcours/${previous.slug}`,
          }}
          next={{ title: next.place, href: `/parcours/${next.slug}` }}
          overview={{ title: "Tout mon parcours", href: "/parcours" }}
        />
      </section>
    </main>
  );
}
