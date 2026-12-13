import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Paragraphs } from "@/components/paragraphs";
import type { CodeSample, Diagram, Illustration } from "@/lib/content";

export function StepsDiagram({ diagram }: Readonly<{ diagram: Diagram }>) {
  const List = diagram.parallel ? "ul" : "ol";

  return (
    <figure className="rounded-2xl bg-white p-5 ring-1 ring-black/10 sm:p-6">
      <h4 className="text-lg font-semibold text-black">{diagram.title}</h4>
      <List className={`mt-5 ${diagram.parallel ? "space-y-3" : ""}`}>
        {diagram.steps.map((step, index) => (
          <li key={step.title}>
            {index > 0 && !diagram.parallel ? (
              <ArrowDown
                aria-hidden="true"
                className="mx-auto my-2 size-5 text-black/45"
              />
            ) : null}
            <div className="rounded-xl bg-neutral-50 px-4 py-3 ring-1 ring-black/10 sm:grid sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-5">
              <p className="font-semibold text-black">{step.title}</p>
              <p className="mt-1 leading-6 text-black/75 sm:mt-0">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </List>
      {diagram.caption ? (
        <figcaption className="mt-4 max-w-[68ch] text-sm leading-6 text-black/60">
          {diagram.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function CodeExcerpt({ excerpt }: Readonly<{ excerpt: CodeSample }>) {
  return (
    <section>
      <h4 className="mb-3 text-lg font-semibold text-black">{excerpt.title}</h4>
      <figure className="overflow-hidden rounded-2xl bg-neutral-950">
        <figcaption className="border-b border-white/15 px-4 py-3 text-sm text-white/75 sm:px-5">
          {excerpt.source}
        </figcaption>
        <pre
          tabIndex={0}
          aria-label={excerpt.title}
          className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-6 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white sm:p-5"
        >
          <code>
            {excerpt.lines.map((line, index) => (
              <span
                key={index}
                className={
                  /^\s*(\/\/|#|--)/.test(line) ? "text-emerald-300" : undefined
                }
              >
                {line}
                {"\n"}
              </span>
            ))}
          </code>
        </pre>
      </figure>
      <div className="mt-4">
        <Paragraphs items={excerpt.explanation} />
      </div>
    </section>
  );
}

export function IllustrationFigure({
  illustration,
  unoptimized = false,
}: Readonly<{ illustration: Illustration; unoptimized?: boolean }>) {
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
