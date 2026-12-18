"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export type SummaryItem = {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
};

// Sans transition ni espace entre les liens : un fondu laisserait plusieurs
// fonds visibles à la fois, et un espace éteindrait le survol entre deux liens.
const linkClasses =
  "block rounded-lg px-3 py-1.5 font-medium hover:text-black not-aria-[current=location]:hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-black aria-[current=location]:bg-black/[0.07] aria-[current=location]:text-black";

function SummaryLinks({
  items,
  activeId,
  onNavigate,
}: Readonly<{
  items: SummaryItem[];
  activeId?: string;
  onNavigate?: () => void;
}>) {
  return (
    <ul className="text-sm leading-5 text-black/65">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            onClick={onNavigate}
            aria-current={activeId === item.id ? "location" : undefined}
            className={linkClasses}
          >
            {item.label}
          </a>
          {item.children ? (
            <ul className="ml-3 border-l border-black/10 pl-1">
              {item.children.map((child) => (
                <li key={child.id}>
                  <a
                    href={`#${child.id}`}
                    onClick={onNavigate}
                    aria-current={
                      activeId === child.id ? "location" : undefined
                    }
                    className={linkClasses}
                  >
                    {child.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function PageSummary({ items }: Readonly<{ items: SummaryItem[] }>) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = items
      .flatMap((item) => [
        item.id,
        ...(item.children ?? []).map(({ id }) => id),
      ])
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);

    const update = () => {
      const passed = sections.filter(
        (section) => section.getBoundingClientRect().top <= 160,
      );
      const last = sections.at(-1);
      // La dernière section est trop courte pour atteindre le haut de l'écran.
      const endReached =
        last && last.getBoundingClientRect().bottom <= window.innerHeight;
      setActiveId((endReached ? last : (passed.at(-1) ?? sections[0]))?.id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <>
      <nav
        aria-label="Sommaire de la page"
        className="sticky top-28 hidden max-h-[calc(100dvh-8rem)] overflow-y-auto lg:block"
      >
        <p className="mb-2 px-3 text-sm font-semibold text-black">Sommaire</p>
        <SummaryLinks items={items} activeId={activeId} />
      </nav>

      <nav
        aria-label="Sommaire de la page"
        className="rounded-2xl bg-neutral-100 lg:hidden"
      >
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="sommaire-mobile"
          className="flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-base font-semibold focus-visible:outline-2 focus-visible:outline-black"
        >
          Sommaire
          <ChevronDown
            aria-hidden="true"
            className={`size-5 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </button>
        <div id="sommaire-mobile" hidden={!open} className="px-1 pb-3">
          <SummaryLinks items={items} onNavigate={() => setOpen(false)} />
        </div>
      </nav>
    </>
  );
}
