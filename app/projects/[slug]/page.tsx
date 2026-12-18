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
import { ProjectScreenshotsMarquee } from "@/components/project-screenshots-marquee";
import { ProjectStatusCard } from "@/components/project-status-card";
import { SkillIcon } from "@/components/skill-icon";
import { allProjects, getProjectBySlug } from "@/lib/projects";
import { getSkillBySlug } from "@/lib/skills";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return allProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Projet introuvable" };
  }

  return {
    title: `${project.title} | Lucas Delanier`,
    description: project.description,
  };
}

const detailSections = [
  { key: "presentation", id: "presentation", title: "Présentation" },
  {
    key: "objectives",
    id: "objectifs",
    title: "Objectifs, contexte, enjeu et risques",
  },
  { key: "steps", id: "etapes", title: "Les étapes" },
  { key: "actors", id: "acteurs", title: "Les acteurs et les interactions" },
  { key: "results", id: "resultats", title: "Les résultats" },
  { key: "aftermath", id: "lendemains", title: "Les lendemains du projet" },
  { key: "criticalView", id: "regard-critique", title: "Mon regard critique" },
] as const;

const summaryItems = [
  ...detailSections.map(({ id, title }) => ({ id, label: title })),
  { id: "competences", label: "Compétences liées" },
];

const stackLogoPaths: Record<string, string> = {
  "Next.js": "/images/stacks/nextjs.png",
  Supabase: "/images/stacks/supabase.png",
  Vercel: "/images/stacks/vercel.png",
  Stripe: "/images/stacks/stripe.png",
  Flutter: "/images/stacks/flutter-logo.png",
  Firebase: "/images/stacks/firebase-logo.png",
  Figma: "/images/stacks/Figma-logo.png",
  "Google Auth": "/images/stacks/google-auth-logo.png",
  "Spotify API": "/images/stacks/spotify-api-logo.png",
  Swift: "/images/stacks/swift-logo.png",
  "TMDB API": "/images/stacks/tmdb-logo.png",
  "React Native": "/images/stacks/react.png",
  "Spring Boot": "/images/stacks/spring_boot.webp",
  Python: "/images/stacks/python.png",
  "Discord Bot": "/images/stacks/discord.webp",
  Expo: "/images/stacks/expo.png",
  NestJS: "/images/stacks/nestjs.png",
  PostgreSQL: "/images/stacks/postgresql.png",
  Railway: "/images/stacks/railway.png",
  "GitHub Actions": "/images/stacks/github-actions.png",
  RevenueCat: "/images/stacks/revenuecat.png",
};

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getNeighbours(allProjects, project);
  const relatedSkills = project.skills.map((link) => {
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

  return (
    <main className="min-h-screen bg-neutral-50 text-black">
      <NavigationBar />

      <section className="mx-auto w-full max-w-6xl px-4 pb-14 pt-4 sm:px-10 lg:px-12 lg:pb-24 lg:pt-6">
        <article className="overflow-clip rounded-[24px] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.08)] ring-1 ring-black/6 sm:rounded-[36px]">
          {project.headerImage ? (
            <Image
              src={project.headerImage.src}
              alt={project.title}
              width={project.headerImage.width}
              height={project.headerImage.height}
              priority
              sizes="(min-width: 1152px) 1104px, 100vw"
              className="block h-auto w-full"
            />
          ) : (
            <div className="relative aspect-[16/10] min-h-[210px] overflow-hidden sm:aspect-[16/7] sm:min-h-[320px] lg:min-h-[420px]">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                className="object-cover object-top bg-white"
              />
            </div>
          )}
          <div className="grid gap-8 px-5 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <div>
              <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-center gap-2">
                  <Image
                    src={project.logo}
                    alt=""
                    width={200}
                    height={200}
                    className="size-16 object-contain sm:size-24"
                  />
                  <h1 className="min-w-0 text-3xl font-semibold tracking-[-0.06em] text-black sm:text-5xl lg:text-7xl">
                    {project.title}
                  </h1>
                </div>
                {project.primaryResource || project.secondaryResource ? (
                  <div className="flex flex-wrap gap-3">
                    {project.primaryResource ? (
                      <a
                        href={project.primaryResource.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-black/84"
                      >
                        {project.primaryResource.label}
                        <ExternalLink className="size-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.secondaryResource ? (
                      <a
                        href={project.secondaryResource.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-fit items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-semibold text-black transition hover:border-black/30 hover:bg-neutral-50"
                      >
                        {project.secondaryResource.label}
                        <ExternalLink className="size-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
              <p className="mt-5 max-w-3xl text-lg leading-7 text-black/82 sm:text-2xl sm:leading-9">
                {project.subtitle}
              </p>
              <p className="mt-6 max-w-3xl text-base leading-8 text-black/62 sm:text-lg">
                {project.description}
              </p>
            </div>
          </div>

          {/* Les vidéos remplacent le défilé des captures quand il y en a. */}
          {project.videos?.length ? (
            <section className="px-5 pt-7 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12">
              <div className="rounded-[22px] bg-neutral-50 p-4 sm:rounded-[28px] sm:p-6">
                <h2 className="text-base font-semibold text-black">
                  Démonstration en vidéo
                </h2>
                <div className="mt-6 space-y-10 sm:mt-8 sm:space-y-12">
                  {project.videos.map((video, index) => (
                    <div
                      key={video.src}
                      className={`flex flex-col items-center gap-5 sm:justify-center sm:gap-10 lg:gap-16 ${
                        index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                      }`}
                    >
                      <video
                        src={video.src}
                        poster={video.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        controls
                        preload="metadata"
                        aria-label={video.title}
                        className="aspect-[9/16] w-full max-w-[280px] shrink-0 rounded-xl bg-neutral-100 object-contain ring-1 ring-black/8 sm:w-[260px] lg:w-[300px] lg:max-w-none"
                      />
                      <div className="w-full max-w-[280px] sm:max-w-md">
                        <h3 className="text-balance text-xl font-semibold tracking-[-0.02em] text-black">
                          {video.title}
                        </h3>
                        <p className="mt-3 text-pretty text-base leading-7 text-black/75 sm:text-[1.0625rem] sm:leading-8">
                          {video.description ?? video.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : (
            <ProjectScreenshotsMarquee
              projectTitle={project.title}
              screenshots={project.screenshots ?? []}
              display={project.screenshotDisplay}
              placeholderCount={project.screenPlaceholders}
            />
          )}

          <div className="px-5 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <section className="mb-4 rounded-[22px] bg-neutral-50 p-4 sm:rounded-[28px] sm:p-6">
              <h2 className="text-base font-semibold text-black">
                Le projet en bref
              </h2>
              <dl className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {project.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-sm text-black/60">{fact.label}</dt>
                    <dd className="mt-1 font-semibold leading-6 text-black">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
            <section className="rounded-[22px] bg-neutral-50 p-4 sm:rounded-[28px] sm:p-6">
              <h2 className="text-base font-semibold text-black">
                Technologies utilisées
              </h2>
              <ul className="mt-5 flex flex-wrap gap-3">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-full bg-white py-2 pl-2 pr-4 ring-1 ring-black/8 sm:gap-3 sm:pr-5"
                  >
                    <span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#ececec]">
                      <Image
                        src={stackLogoPaths[item] ?? "/stack/placeholder.svg"}
                        alt=""
                        width={28}
                        height={28}
                        className="size-7 object-contain"
                      />
                    </span>
                    <span className="text-sm font-semibold tracking-[-0.03em] text-black sm:text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:mt-14 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
              <div>
                <PageSummary items={summaryItems} />
              </div>
              <div className="space-y-14">
                {detailSections.map(({ key, id, title }) => (
                  <DetailSection key={id} id={id} title={title}>
                    {key === "aftermath" && project.currentStatus ? (
                      <ProjectStatusCard status={project.currentStatus} />
                    ) : null}
                    {key === "steps" ? (
                      <StepBlocks blocks={project.sections[key]} />
                    ) : (
                      <TextBlocks blocks={project.sections[key]} />
                    )}
                  </DetailSection>
                ))}
                <DetailSection id="competences" title="Compétences liées">
                  <RelatedCards items={relatedSkills} />
                </DetailSection>
              </div>
            </div>
          </div>
        </article>

        <PreviousNext
          label="Autres réalisations"
          previous={{
            title: previous.title,
            href: `/projects/${previous.slug}`,
          }}
          next={{ title: next.title, href: `/projects/${next.slug}` }}
          overview={{ title: "Toutes mes réalisations", href: "/projects" }}
        />
      </section>
    </main>
  );
}
