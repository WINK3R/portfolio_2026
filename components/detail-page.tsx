import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  CodeExcerpt,
  IllustrationFigure,
  StepsDiagram,
} from "@/components/evidence";
import { Paragraphs } from "@/components/paragraphs";
import type { TextBlock } from "@/lib/content";

export function DetailSection({
  id,
  title,
  children,
}: Readonly<{ id: string; title: string; children: ReactNode }>) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titre`}
      className="scroll-mt-28 border-t border-black/10 pt-10 first:border-t-0 first:pt-0"
    >
      <h2
        id={`${id}-titre`}
        className="text-balance text-2xl font-semibold tracking-[-0.04em] text-black sm:text-4xl"
      >
        {title}
      </h2>
      <div className="mt-7">{children}</div>
    </section>
  );
}

/** Les paragraphes d'un bloc, suivis de ses preuves éventuelles. */
function BlockContent({ block }: Readonly<{ block: TextBlock }>) {
  return (
    <div className="space-y-7">
      <Paragraphs items={block.paragraphs} />
      {block.diagram ? <StepsDiagram diagram={block.diagram} /> : null}
      {block.codeExcerpts?.map((excerpt) => (
        <CodeExcerpt key={excerpt.title} excerpt={excerpt} />
      ))}
      {block.images?.map((image) => (
        <IllustrationFigure key={image.src} illustration={image} />
      ))}
    </div>
  );
}

export function TextBlocks({
  blocks,
  headingLevel: Heading = "h3",
}: Readonly<{ blocks: TextBlock[]; headingLevel?: "h3" | "h4" }>) {
  return (
    <div className="space-y-9">
      {blocks.map((block, index) => (
        <div key={index}>
          {block.title ? (
            <Heading
              className={`mb-3 text-balance font-semibold tracking-[-0.02em] text-black ${
                Heading === "h3" ? "text-xl" : "text-lg"
              }`}
            >
              {block.title}
            </Heading>
          ) : null}
          <BlockContent block={block} />
        </div>
      ))}
    </div>
  );
}

export function StepBlocks({ blocks }: Readonly<{ blocks: TextBlock[] }>) {
  return (
    <ol>
      {blocks.map((block, index) => (
        <li key={index} className="relative pb-10 pl-12 last:pb-0 sm:pl-16">
          {index < blocks.length - 1 ? (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-4 top-10 w-px bg-black/12 sm:left-5"
            />
          ) : null}
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 flex size-8 items-center justify-center rounded-full bg-black text-sm font-semibold tabular-nums text-white sm:size-10 sm:text-base"
          >
            {index + 1}
          </span>
          <h3 className="mb-3 text-balance pt-0.5 text-xl font-semibold tracking-[-0.02em] text-black sm:pt-1.5">
            {block.title}
          </h3>
          <BlockContent block={block} />
        </li>
      ))}
    </ol>
  );
}

export type RelatedCard = {
  title: string;
  description?: string;
  href?: string;
  image?: string;
  icon?: ReactNode;
};

export function RelatedCards({ items }: Readonly<{ items: RelatedCard[] }>) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const content = (
          <>
            {item.image ? (
              <Image
                src={item.image}
                alt=""
                width={96}
                height={96}
                className="size-12 shrink-0 rounded-xl object-contain"
              />
            ) : (
              item.icon
            )}
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-black">
                {item.title}
              </span>
              {item.description ? (
                <span className="mt-0.5 line-clamp-2 text-sm leading-5 text-black/60">
                  {item.description}
                </span>
              ) : null}
            </span>
          </>
        );

        return (
          <li key={item.title}>
            {item.href ? (
              <Link
                href={item.href}
                className="group flex h-full items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-black/10 transition hover:bg-neutral-50 hover:ring-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                {content}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 shrink-0 text-black/45 transition group-hover:translate-x-0.5 group-hover:text-black"
                />
              </Link>
            ) : (
              <div className="flex h-full items-center gap-4 rounded-2xl bg-neutral-50 p-4">
                {content}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

type PageLink = { title: string; href: string };

export function PreviousNext({
  label,
  previous,
  next,
  overview,
}: Readonly<{
  label: string;
  previous: PageLink;
  next: PageLink;
  overview: PageLink;
}>) {
  const classes =
    "flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-black/10 transition hover:ring-black/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:p-5";

  return (
    <nav
      aria-label={label}
      className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_1fr]"
    >
      <Link href={previous.href} className={classes}>
        <ArrowLeft aria-hidden="true" className="size-5 shrink-0" />
        <span>
          <span className="block text-sm text-black/60">Précédente</span>
          <span className="block font-semibold">{previous.title}</span>
        </span>
      </Link>
      <Link
        href={overview.href}
        className={`${classes} justify-center text-center font-semibold`}
      >
        {overview.title}
      </Link>
      <Link href={next.href} className={`${classes} justify-end text-right`}>
        <span>
          <span className="block text-sm text-black/60">Suivante</span>
          <span className="block font-semibold">{next.title}</span>
        </span>
        <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
      </Link>
    </nav>
  );
}

/** Retourne les éléments voisins, en bouclant aux deux extrémités. */
export function getNeighbours<Item>(items: Item[], current: Item) {
  const index = items.indexOf(current);

  return {
    previous: items[(index - 1 + items.length) % items.length],
    next: items[(index + 1) % items.length],
  };
}
