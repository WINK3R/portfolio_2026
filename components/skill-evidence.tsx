import { ArrowUpRight } from "lucide-react";
import { Paragraphs } from "@/components/paragraphs";
import { SkillRating } from "@/components/skill-rating";
import type { SkillLevel, SkillNews, SkillPlan } from "@/lib/skills";

const externalLink =
  "inline-flex items-center gap-1.5 font-semibold text-black underline decoration-black/30 underline-offset-4 transition hover:decoration-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black";

function ExternalLink({
  label,
  href,
}: Readonly<{ label: string; href: string }>) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={externalLink}
    >
      {label}
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
      <span className="sr-only">(nouvel onglet)</span>
    </a>
  );
}

export function NewsCard({ news }: Readonly<{ news: SkillNews }>) {
  return (
    <article className="rounded-3xl bg-neutral-50 p-5 ring-1 ring-black/8 sm:p-8">
      <p className="text-sm font-semibold text-black/60">{news.date}</p>
      <h3 className="mb-4 mt-2 text-balance text-xl font-semibold tracking-[-0.03em] text-black sm:text-2xl">
        {news.title}
      </h3>
      <Paragraphs items={news.summary} />
      <p className="mt-4 text-sm leading-6">
        Source : <ExternalLink {...news.source} />
      </p>
      <section className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-black/10 sm:p-6">
        <h4 className="mb-3 text-lg font-semibold text-black">
          Le lien avec ma pratique
        </h4>
        <Paragraphs items={news.link} />
      </section>
    </article>
  );
}

export function ProgressPlan({
  plan,
  currentLevel,
}: Readonly<{ plan: SkillPlan; currentLevel: SkillLevel }>) {
  return (
    <section
      id="plan"
      className="mt-10 scroll-mt-28 rounded-3xl bg-neutral-50 p-5 ring-1 ring-black/8 sm:p-8"
    >
      <h3 className="text-balance text-xl font-semibold tracking-[-0.03em] text-black sm:text-2xl">
        Mon plan de progression
      </h3>
      <div className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
        <div>
          <p className="mb-1 text-sm text-black/60">Aujourd&apos;hui</p>
          <SkillRating level={currentLevel} showValue />
        </div>
        <div>
          <p className="mb-1 text-sm text-black/60">
            Niveau visé, {plan.horizon}
          </p>
          <SkillRating level={plan.targetLevel} showValue />
        </div>
      </div>
      <dl className="mt-7 divide-y divide-black/10 border-t border-black/10">
        {plan.steps.map((step) => (
          <div
            key={step.label}
            className="py-5 last:pb-0 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="font-semibold text-black">{step.label}</dt>
            <dd className="mt-1 leading-7 text-black/75 sm:mt-0">
              {step.text}
              {step.resource ? (
                <span className="mt-2 block text-sm">
                  <ExternalLink {...step.resource} />
                </span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
