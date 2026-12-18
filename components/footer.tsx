import Image from "next/image";
import Link from "next/link";

const pages = [
  { label: "À propos", href: "/about" },
  { label: "Compétences", href: "/competences" },
  { label: "Matrice de compétences", href: "/competences/matrice" },
  { label: "Réalisations", href: "/projects" },
  { label: "Parcours", href: "/parcours" },
];

const linkClass =
  "w-fit transition hover:translate-x-0.5 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-black/8 bg-linear-to-b from-white to-neutral-50 px-6 pt-14 text-black sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-10 border-b border-black/8 pb-10 sm:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              aria-label="Lucas Delanier, retour à l'accueil"
              className="inline-flex items-center gap-3 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <Image
                src="/images/photo-about-me-2.png"
                alt="Portrait de Lucas Delanier"
                width={56}
                height={56}
                className="size-14 rounded-full object-cover ring-1 ring-black/10"
              />
              <span className="text-xl font-semibold tracking-tight">
                Lucas Delanier
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-black/58">
              Développeur & designer UI/UX
            </p>
            <a
              href="mailto:delanierlucas@gmail.com"
              className="mt-6 inline-flex h-11 items-center rounded-full bg-black px-5 text-sm font-semibold text-white transition hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Me contacter
            </a>
          </div>

          <nav aria-label="Pages du portfolio">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-black">
              Portfolio
            </p>
            <ul className="flex flex-col gap-3 text-sm font-medium text-black/58">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={linkClass}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-black">
              Contact
            </p>
            <ul className="flex flex-col gap-3 text-sm font-medium text-black/58">
              <li>
                <a href="mailto:delanierlucas@gmail.com" className={linkClass}>
                  delanierlucas@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="/pdf/CV-delanier.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Voir mon CV
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-5 text-xs font-medium text-black/45">
          <span>© {new Date().getFullYear()} Lucas Delanier</span>
          <span>Portfolio réalisé avec Next.js</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none -mb-[0.2em] select-none bg-linear-to-b from-black/9 via-black/4 to-transparent bg-clip-text text-center text-[clamp(72px,24vw,360px)] font-bold leading-[0.8] tracking-[-0.05em] text-transparent"
      >
        Delanier
      </div>
    </footer>
  );
}
