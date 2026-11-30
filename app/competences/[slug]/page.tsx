import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NavigationBar } from "@/components/navigation-bar";
import { SkillIcon } from "@/components/skill-icon";
import { SkillRating } from "@/components/skill-rating";
import { SkillScreenshotsCarousel } from "@/components/skill-screenshots-carousel";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { allSkills, getSkillBySlug } from "@/lib/skills";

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
    title: `${skill.title} | Portfolio`,
    description: skill.description,
  };
}

export default async function SkillDetailPage({ params }: SkillPageProps) {
  const { slug } = await params;
  const skill = getSkillBySlug(slug);

  if (!skill) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-neutral-50 text-black">
      <NavigationBar />
      <section className="mx-auto w-full max-w-6xl px-4 pb-10 pt-4 sm:px-10 lg:px-12 lg:pb-16 lg:pt-6">
        <article className="overflow-hidden rounded-[24px] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.08)] ring-1 ring-black/6 sm:rounded-[36px]">
          <div className="relative min-h-[240px] sm:min-h-[360px] lg:min-h-[440px]">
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
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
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
              <p className="mt-4 max-w-3xl text-justify text-base leading-7 text-white/84 sm:text-lg sm:leading-8">
                {skill.description}
              </p>
            </div>
          </div>

          <div className="px-5 py-7 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <section className="w-full">
              <h2 className="text-2xl font-semibold tracking-[-0.05em] text-black sm:text-3xl">
                Ma définition
              </h2>
              <div className="mt-6 space-y-6 text-justify text-[1.04rem] leading-8 text-black/70 lg:text-[1.08rem] lg:leading-9">
                {skill.sections.definition.map((paragraph, index) => (
                  <p key={`${skill.slug}-definition-${index}`}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="mt-14 w-full border-t border-black/8 pt-10">
              <h2 className="text-2xl font-semibold tracking-[-0.05em] text-black sm:text-3xl">
                Mes éléments de preuve
              </h2>
              <div className="mt-6 space-y-6 text-justify text-[1.04rem] leading-8 text-black/70 lg:text-[1.08rem] lg:leading-9">
                {(Array.isArray(skill.sections.proof.intro)
                  ? skill.sections.proof.intro
                  : [skill.sections.proof.intro]
                ).map((paragraph, index) => (
                  <p key={`${skill.slug}-proof-intro-${index}`}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 space-y-8">
                {skill.sections.proof.stories.map((story, index) => (
                  <Collapsible
                    key={`${skill.slug}-story-${index}`}
                    defaultOpen={index === 0}
                    className="rounded-[22px] bg-white ring-1 ring-black/10 sm:rounded-[28px]"
                  >
                    <CollapsibleTrigger className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-7">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-black/35">
                          Anecdote {index + 1}
                        </p>
                        <h3 className="mt-3 text-xl font-semibold tracking-[-0.04em] text-black sm:text-2xl">
                          {story.title}
                        </h3>
                      </div>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black/60 ring-1 ring-black/8">
                        <svg
                          aria-hidden="true"
                          className="size-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        >
                          <path d="M12 5v14" />
                          <path d="M5 12h14" />
                        </svg>
                      </span>
                    </CollapsibleTrigger>

                    <CollapsibleContent className="border-t border-black/8 px-5 pb-5 pt-5 sm:px-7 sm:pb-7 sm:pt-6">
                      <div className="space-y-5 text-justify text-[1.01rem] leading-8 text-black/68">
                        {story.paragraphs.map((paragraph, paragraphIndex) => (
                          <p key={`${skill.slug}-story-${index}-paragraph-${paragraphIndex}`}>
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {story.illustration ? (
                        <figure className="mt-8">
                          <a
                            href={story.illustration.src}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Ouvrir le schéma en grand dans un nouvel onglet"
                            className="block overflow-hidden rounded-2xl border border-black/10 bg-white transition hover:border-black/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                          >
                            <Image
                              src={story.illustration.src}
                              alt={story.illustration.alt}
                              width={story.illustration.width}
                              height={story.illustration.height}
                              unoptimized
                              className="h-auto w-full"
                            />
                          </a>
                          <figcaption className="mt-3 text-sm leading-6 text-black/55">
                            {story.illustration.caption}
                          </figcaption>
                        </figure>
                      ) : null}

                      {story.result || story.valueAdded ? (
                        <div className="mt-6 space-y-4">
                          {story.result ? (
                            <div className="rounded-[22px] bg-white p-5 ring-1 ring-black/6">
                              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-black/35">
                                Résultat
                              </p>
                              <p className="mt-3 text-justify text-base leading-7 text-black/70">
                                {story.result}
                              </p>
                              {story.resultCarousel ? (
                                <SkillScreenshotsCarousel
                                  title={story.resultCarousel.title}
                                  images={story.resultCarousel.images}
                                />
                              ) : null}
                              {story.resultImages?.length ? (
                                <div className="mt-6 space-y-7">
                                  {story.resultImages.map((illustration) => (
                                    <figure key={illustration.src}>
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
                                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 900px"
                                          className="h-auto w-full"
                                        />
                                      </a>
                                      <figcaption className="mt-3 text-sm leading-6 text-black/55">
                                        {illustration.caption}
                                      </figcaption>
                                    </figure>
                                  ))}
                                </div>
                              ) : null}
                            </div>
                          ) : null}
                          {story.valueAdded ? (
                            <div className="rounded-[22px] bg-white p-5 ring-1 ring-black/6">
                              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-black/35">
                                Valeur ajoutée
                              </p>
                              <p className="mt-3 text-justify text-base leading-7 text-black/70">
                                {story.valueAdded}
                              </p>
                            </div>
                          ) : null}
                        </div>
                      ) : null}

                      {story.relatedItems && story.relatedItems.length > 0 ? (
                        <div className="mt-6 flex flex-wrap gap-3">
                          {story.relatedItems.map((item) =>
                            item.href ? (
                              <Link
                                key={`${skill.slug}-${story.title}-${item.label}`}
                                href={item.href}
                                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black/68 ring-1 ring-black/8 transition hover:text-black"
                              >
                                {item.label}
                              </Link>
                            ) : (
                              <span
                                key={`${skill.slug}-${story.title}-${item.label}`}
                                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black/50 ring-1 ring-black/8"
                              >
                                {item.label}
                              </span>
                            ),
                          )}
                        </div>
                      ) : null}
                    </CollapsibleContent>
                  </Collapsible>
                ))}
              </div>

              <div className="mt-8 space-y-6 text-justify text-[1.04rem] leading-8 text-black/70 lg:text-[1.08rem] lg:leading-9">
                {skill.sections.proof.closing.map((paragraph, index) => (
                  <p key={`${skill.slug}-proof-closing-${index}`}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="mt-14 w-full border-t border-black/8 pt-10">
              <h2 className="text-2xl font-semibold tracking-[-0.05em] text-black sm:text-3xl">
                Mon autocritique
              </h2>
              <div className="mt-6 space-y-6 text-justify text-[1.04rem] leading-8 text-black/70 lg:text-[1.08rem] lg:leading-9">
                {skill.sections.selfReview.map((paragraph, index) => (
                  <p key={`${skill.slug}-self-review-${index}`}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="mt-14 w-full border-t border-black/8 pt-10">
              <h2 className="text-2xl font-semibold tracking-[-0.05em] text-black sm:text-3xl">
                Mon évolution dans cette compétence
              </h2>
              <div className="mt-6 space-y-6 text-justify text-[1.04rem] leading-8 text-black/70 lg:text-[1.08rem] lg:leading-9">
                {skill.sections.growth.map((paragraph, index) => (
                  <p key={`${skill.slug}-growth-${index}`}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="mt-14 w-full border-t border-black/8 pt-10">
              <h2 className="text-2xl font-semibold tracking-[-0.05em] text-black sm:text-3xl">
                Réalisations liées
              </h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {skill.relatedProjects.map((item) =>
                  item.href ? (
                    <Link
                      key={`${skill.slug}-related-${item.label}`}
                      href={item.href}
                      className="rounded-full bg-[#f8f6f1] px-4 py-2 text-sm font-medium text-black/70 ring-1 ring-black/8 transition hover:bg-white hover:text-black"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      key={`${skill.slug}-related-${item.label}`}
                      className="rounded-full bg-[#f8f6f1] px-4 py-2 text-sm font-medium text-black/50 ring-1 ring-black/8"
                    >
                      {item.label}
                    </span>
                  ),
                )}
              </div>
            </section>
          </div>
        </article>
      </section>
    </main>
  );
}
