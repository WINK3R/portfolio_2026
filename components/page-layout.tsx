import type { ReactNode } from "react";
import { NavigationBar } from "@/components/navigation-bar";

/** Structure et en-tête communs aux pages générales (listes, matrice, parcours). */
export function PageLayout({
  eyebrow,
  title,
  description,
  actions,
  children,
}: Readonly<{
  eyebrow: string;
  title: string;
  description: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}>) {
  return (
    <main className="min-h-screen bg-neutral-50 text-black">
      <NavigationBar />

      <section className="mx-auto w-full max-w-7xl px-4 pb-14 pt-8 sm:px-10 lg:px-16 lg:pb-24 lg:pt-12">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-black/60">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.06em] text-black sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-black/60">{description}</p>
          {actions ? <div className="mt-6">{actions}</div> : null}
        </header>

        <div className="mt-12">{children}</div>
      </section>
    </main>
  );
}
