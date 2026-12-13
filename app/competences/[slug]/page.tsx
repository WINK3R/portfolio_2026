import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  DetailSection,
  getNeighbours,
  PreviousNext,
  RelatedCards,
  TextBlocks,
  type RelatedCard,
} from "@/components/detail-page";
import { CodeExcerpt, StepsDiagram } from "@/components/evidence";
import { experiences } from "@/components/experiences-section";
import { NavigationBar } from "@/components/navigation-bar";
import { PageSummary } from "@/components/page-summary";
import { Paragraphs } from "@/components/paragraphs";
import { NewsCard, ProgressPlan } from "@/components/skill-evidence";
import { SkillIcon } from "@/components/skill-icon";
import { SkillRating } from "@/components/skill-rating";
import { SkillScreenshotsCarousel } from "@/components/skill-screenshots-carousel";
import { getProjectBySlug } from "@/lib/projects";
import {
  allSkills,
  getSkillBySlug,
  type RelatedItem,
  type SkillIllustration,
  type SkillStory,
} from "@/lib/skills";

type SkillPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return allSkills.map((skill) => ({
    slug: skill.slug,
  }));
}

export async function generateMetadata({
  params,
}: SkillPageProps): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);

  if (!skill) {
    return {
      title: "Compétence introuvable",
    };
  }

  return {
    title: `${skill.title} | Lucas Delanier`,
    description: skill.description,
  };
}

function toRelatedCard(item: RelatedItem): RelatedCard {
  const project = getProjectBySlug(item.href?.replace("/projects/", "") ?? "");

  if (project) {
    return {
      title: project.title,
      description: project.subtitle,
      href: item.href,
      image: project.logo,
    };
  }

  const experience = experiences.find(
    ({ slug }) => item.href === `/parcours#${slug}`,
  );

  if (experience) {
    return {
      title: experience.place,
      description: `${experience.title}, ${experience.period}`,
      href: item.href,
      image: experience.logo.src,
    };
  }

  return { title: item.label, href: item.href };
}

function Illustration({
  illustration,
  unoptimized = false,
}: Readonly<{ illustration: SkillIllustration; unoptimized?: boolean }>) {
  return (
    <figure>
      <a
        href={illustration.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ouvrir en grand : ${illustration.alt}`}
        className="block overflow-hidden rounded-xl border border-black/10 bg-white transition hover:border-black/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
      >
        <Image
          src={illustration.src}
          alt={illustration.alt}
          width={illustration.width}
          height={illustration.height}
          unoptimized={unoptimized}
          sizes="(max-width: 1024px) 90vw, 760px"
          className="h-auto w-full"
        />
      </a>
      <figcaption className="mt-3 max-w-[68ch] text-sm leading-6 text-black/60">
        {illustration.caption}
      </figcaption>
    </figure>
  );
}

function Story({
  story,
  id,
  number,
}: Readonly<{ story: SkillStory; id: string; number: number }>) {
  const images = story.resultImages ?? [];

  return (
    <article
      id={id}
      className="scroll-mt-28 rounded-3xl bg-neutral-50 p-5 ring-1 ring-black/8 sm:p-8"
    >
      <p className="text-sm font-semibold text-black/60">Anecdote {number}</p>
      <h3 className="mt-2 text-balance text-xl font-semibold tracking-[-0.03em] text-black sm:text-2xl">
        {story.title}
      </h3>
      <div className="mt-7 space-y-9">
        <TextBlocks blocks={story.blocks} headingLevel="h4" />
        {story.illustration ? (
          <Illustration illustration={story.illustration} unoptimized />
        ) : null}
        {story.diagram ? <StepsDiagram diagram={story.diagram} /> : null}
        {story.codeExcerpts?.map((excerpt) => (
          <CodeExcerpt key={excerpt.title} excerpt={excerpt} />
        ))}
        {story.result ? (
          <section>
            <h4 className="mb-3 text-lg font-semibold text-black">
              Le résultat
            </h4>
            <Paragraphs items={story.result} />
            {story.resultCarousel ? (
              <SkillScreenshotsCarousel
                title={story.resultCarousel.title}
                images={story.resultCarousel.images}
              />
            ) : null}
            {images.length > 0 ? (
              <div className="mt-7 space-y-7">
                {images.map((image) => (
                  <Illustration key={image.src} illustration={image} />
                ))}
              </div>
            ) : null}
          </section>
        ) : null}
        {story.valueAdded ? (
          <section className="rounded-2xl bg-white p-5 ring-1 ring-black/10 sm:p-6">
            <h4 className="mb-3 text-lg font-semibold text-black">
              Ma valeur ajoutée
            </h4>
            <Paragraphs items={story.valueAdded} />
          </section>
        ) : null}
        {story.relatedItems?.length ? (
          <section>
            <h4 className="mb-3 text-lg font-semibold text-black">
              En lien avec cette anecdote
            </h4>
            <RelatedCards items={story.relatedItems.map(toRelatedCard)} />
          </section>
        ) : null}
      </div>
    </article>
  );
}

export default async function SkillDetailPage({ params }: SkillPageProps) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);

  if (!skill) {
    notFound();
  }

  const { definition, news, proof, selfReview, growth, plan } = skill.sections;
  const { previous, next } = getNeighbours(allSkills, skill);
  const summaryItems = [
    { id: "definition", label: "Ma définition" },
    { id: "actualite", label: "Dans l'actualité" },
    {
      id: "preuves",
      label: "Mes éléments de preuve",
      children: proof.stories.map((_, index) => ({
        id: `anecdote-${index + 1}`,
        label: `Anecdote ${index + 1}`,
      })),
    },
    { id: "autocritique", label: "Mon autocritique" },
    {
      id: "evolution",
      label: "Mon évolution",
      children: [{ id: "plan", label: "Mon plan de progression" }],
    },
    { id: "realisations", label: "Réalisations liées" },
  ];

  return (
    <main className="min-h-screen bg-neutral-50 text-black">
      <NavigationBar />
      <section className="mx-auto w-full max-w-6xl px-4 pb-10 pt-4 sm:px-10 lg:px-12 lg:pb-16 lg:pt-6">
        <article className="overflow-clip rounded-[24px] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.08)] ring-1 ring-black/6 sm:rounded-[36px]">
          <div className="relative flex min-h-[240px] items-end sm:min-h-[360px] lg:min-h-[440px]">
            <Image
              src={skill.heroImage}
              alt={skill.title}
              fill
              className="object-cover"
            />
            <div
              className="absolute inset-0 mix-blend-multiply opacity-55"
              style={{ backgroundColor: skill.accentColor }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/20 to-transparent" />
            <div className="relative w-full p-5 pt-10 sm:p-8 lg:p-10">
              <div
                className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-2xl shadow-black/20 ring-1 ring-white/24 sm:mb-5 sm:h-16 sm:w-16 sm:rounded-3xl"
                style={{ backgroundColor: skill.accentColor }}
              >
                <SkillIcon name={skill.icon} className="size-8" />
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/72">
                  {skill.category === "technique"
                    ? "Compétence technique"
                    : "Compétence humaine"}
                </p>
                <SkillRating
                  level={skill.level}
                  showValue
                  className="rounded-full bg-black/18 px-3 py-1.5 text-white ring-1 ring-white/20 backdrop-blur-sm"
                />
              </div>
              <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl">
                {skill.title}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-white/84 sm:text-lg sm:leading-8">
                {skill.description}
              </p>
            </div>
          </div>

          <div className="px-5 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
              <div>
                <PageSummary items={summaryItems} />
              </div>
              <div className="space-y-14">
                <DetailSection id="definition" title="Ma définition">
                  <TextBlocks blocks={definition} />
                </DetailSection>

                <DetailSection id="actualite" title="Dans l'actualité">
                  <NewsCard news={news} />
                </DetailSection>

                <DetailSection id="preuves" title="Mes éléments de preuve">
                  <TextBlocks blocks={proof.intro} />
                  <div className="mt-10 space-y-8">
                    {proof.stories.map((story, index) => (
                      <Story
                        key={story.title}
                        story={story}
                        id={`anecdote-${index + 1}`}
                        number={index + 1}
                      />
                    ))}
                  </div>
                  {proof.closing.length > 0 ? (
                    <div className="mt-10">
                      <TextBlocks blocks={proof.closing} />
                    </div>
                  ) : null}
                </DetailSection>

                <DetailSection id="autocritique" title="Mon autocritique">
                  <TextBlocks blocks={selfReview} />
                </DetailSection>

                <DetailSection
                  id="evolution"
                  title="Mon évolution dans cette compétence"
                >
                  <TextBlocks blocks={growth} />
                  <ProgressPlan plan={plan} currentLevel={skill.level} />
                </DetailSection>

                <DetailSection id="realisations" title="Réalisations liées">
                  <RelatedCards
                    items={skill.relatedProjects.map(toRelatedCard)}
                  />
                </DetailSection>
              </div>
            </div>
          </div>
        </article>

        <PreviousNext
          label="Autres compétences"
          previous={{
            title: previous.title,
            href: `/competences/${previous.slug}`,
          }}
          next={{ title: next.title, href: `/competences/${next.slug}` }}
          overview={{ title: "Toutes mes compétences", href: "/competences" }}
        />
      </section>
    </main>
  );
}
