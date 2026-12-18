"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type NavigationLink = {
  label: string;
  href: string;
  icon?: string;
};

export type NavigationItem = NavigationLink & {
  groups?: {
    title: string;
    links: NavigationLink[];
  }[];
  footerLink?: NavigationLink;
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

const collapsed = { height: 0 };
const unfolded = { height: "auto" };

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Identity({ onNavigate }: Readonly<{ onNavigate: () => void }>) {
  return (
    <Link
      href="/"
      aria-label="Lucas Delanier, retour à l'accueil"
      onClick={onNavigate}
      className={`flex shrink-0 items-center gap-2.5 rounded-full pr-2 ${focusRing}`}
    >
      <Image
        src="/images/photo-about-me-2.png"
        alt="Portrait de Lucas Delanier"
        width={44}
        height={44}
        loading="eager"
        className="size-11 rounded-full object-cover"
      />
      <span className="whitespace-nowrap text-sm font-semibold text-black">
        Lucas Delanier
      </span>
    </Link>
  );
}

function SubmenuLabel({ link }: Readonly<{ link: NavigationLink }>) {
  return (
    <>
      {link.icon ? (
        <Image
          src={link.icon}
          alt=""
          width={28}
          height={28}
          loading="eager"
          className="size-7 shrink-0 rounded-lg object-cover"
        />
      ) : null}
      {link.label}
    </>
  );
}

export function NavigationMenu({
  items,
}: Readonly<{ items: NavigationItem[] }>) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  // Passage direct d'un sous-menu à l'autre : on échange les panneaux sans animation.
  const [isSwitching, setIsSwitching] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const reduceMotion = useReducedMotion();
  const transition = {
    duration: reduceMotion ? 0 : 0.28,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  const submenuVariants = {
    collapsed: (switching: boolean) => ({
      height: 0,
      transition: switching ? { duration: 0 } : transition,
    }),
    unfolded: { height: "auto", transition },
  };

  const showSubmenu = (label: string | null) => {
    setIsSwitching(
      label !== null && openSubmenu !== null && label !== openSubmenu,
    );
    setOpenSubmenu(label);
  };

  const closeAll = () => {
    setMenuOpen(false);
    setOpenSubmenu(null);
  };

  const toggleSubmenu = (label: string) =>
    showSubmenu(openSubmenu === label ? null : label);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setOpenSubmenu(null);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
        setOpenSubmenu(null);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Menu principal"
      className="sticky top-0 z-50 flex w-full items-center justify-center px-3 pt-4 sm:px-5 sm:pt-6"
    >
      <div
        className={`w-full rounded-3xl bg-[#F2F2F2] transition-shadow duration-300 lg:w-auto lg:rounded-full ${
          isScrolled ? "shadow-[0_18px_45px_rgba(0,0,0,0.12)]" : ""
        }`}
      >
        <div className="hidden h-14 items-center justify-between gap-3 p-1.5 lg:flex">
          <Identity onNavigate={closeAll} />

          <ul
            className="flex items-center"
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") {
                showSubmenu(null);
              }
            }}
          >
            {items.map((item) => {
              const active = isActive(pathname, item.href);
              const expanded = openSubmenu === item.label;
              const submenuId = `sous-menu-${item.href.slice(1)}`;

              return (
                <li
                  key={item.label}
                  className="relative"
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") {
                      showSubmenu(item.groups ? item.label : null);
                    }
                  }}
                >
                  <div
                    className={`flex items-center rounded-full hover:bg-black/10 ${
                      expanded ? "bg-black/10" : active ? "bg-black/[0.07]" : ""
                    }`}
                  >
                    <Link
                      href={item.href}
                      onClick={closeAll}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`rounded-full py-3 pl-4 text-sm font-medium ${
                        item.groups ? "pr-1" : "pr-4"
                      } ${focusRing}`}
                    >
                      {item.label}
                    </Link>
                    {item.groups ? (
                      <button
                        type="button"
                        onClick={() => toggleSubmenu(item.label)}
                        aria-expanded={expanded}
                        aria-controls={submenuId}
                        aria-label={`Sous-menu ${item.label}`}
                        className={`flex h-10 items-center rounded-full pl-1 pr-3 text-black/55 ${focusRing}`}
                      >
                        <ChevronDown
                          aria-hidden="true"
                          className={`size-4 transition-transform ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    ) : null}
                  </div>

                  <AnimatePresence custom={isSwitching}>
                    {item.groups && expanded ? (
                      <div
                        key={submenuId}
                        id={submenuId}
                        className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
                      >
                        <motion.div
                          custom={isSwitching}
                          variants={submenuVariants}
                          initial={isSwitching ? false : "collapsed"}
                          animate="unfolded"
                          exit="collapsed"
                          className="overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_rgba(0,0,0,0.16)] ring-1 ring-black/8"
                        >
                          <div className="p-5">
                            <div className="flex gap-6">
                              {item.groups.map((group) => (
                                <div key={group.title} className="min-w-52">
                                  <p className="px-3 text-xs font-semibold text-black/55">
                                    {group.title}
                                  </p>
                                  <ul className="mt-2">
                                    {group.links.map((link) => (
                                      <li key={link.href}>
                                        <Link
                                          href={link.href}
                                          onClick={closeAll}
                                          aria-current={
                                            pathname === link.href
                                              ? "page"
                                              : undefined
                                          }
                                          className={`flex items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium not-aria-[current=page]:hover:bg-black/5 aria-[current=page]:bg-black/[0.07] ${focusRing}`}
                                        >
                                          <SubmenuLabel link={link} />
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                            {item.footerLink ? (
                              <Link
                                href={item.footerLink.href}
                                onClick={closeAll}
                                className={`mt-4 block rounded-xl bg-[#F2F2F2] px-3 py-2.5 text-center text-sm font-semibold transition hover:bg-black/10 ${focusRing}`}
                              >
                                {item.footerLink.label}
                              </Link>
                            ) : null}
                          </div>
                        </motion.div>
                      </div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="flex h-full items-center gap-1">
            <a
              href="/pdf/CV-delanier.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-full items-center whitespace-nowrap rounded-full px-4 text-sm font-medium text-black/65 transition hover:text-black ${focusRing}`}
            >
              Voir mon CV
            </a>
            <a
              href="mailto:delanierlucas@gmail.com"
              className={`flex items-center whitespace-nowrap rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-black/85 ${focusRing}`}
            >
              Me contacter
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between p-2 lg:hidden">
          <Identity onNavigate={closeAll} />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className={`flex size-11 items-center justify-center rounded-full border border-black/10 bg-white text-black ${focusRing}`}
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              key="menu-mobile"
              id="menu-mobile"
              initial={collapsed}
              animate={unfolded}
              exit={collapsed}
              transition={transition}
              className="overflow-hidden lg:hidden"
            >
              <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-black/8 px-3 pb-3 pt-2">
                <ul className="space-y-1">
                  {items.map((item) => {
                    const expanded = openSubmenu === item.label;
                    const submenuId = `sous-menu-mobile-${item.href.slice(1)}`;

                    return (
                      <li key={item.label}>
                        <div className="flex items-center">
                          <Link
                            href={item.href}
                            onClick={closeAll}
                            aria-current={
                              pathname === item.href ? "page" : undefined
                            }
                            className={`flex-1 rounded-2xl px-4 py-3 text-base font-medium ${
                              isActive(pathname, item.href)
                                ? "bg-black/[0.07]"
                                : ""
                            } ${focusRing}`}
                          >
                            {item.label}
                          </Link>
                          {item.groups ? (
                            <button
                              type="button"
                              onClick={() => toggleSubmenu(item.label)}
                              aria-expanded={expanded}
                              aria-controls={submenuId}
                              aria-label={`Sous-menu ${item.label}`}
                              className={`flex size-11 items-center justify-center rounded-full ${focusRing}`}
                            >
                              <ChevronDown
                                aria-hidden="true"
                                className={`size-5 transition-transform ${
                                  expanded ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          ) : null}
                        </div>
                        <AnimatePresence initial={false}>
                          {item.groups && expanded ? (
                            <motion.div
                              key={submenuId}
                              id={submenuId}
                              initial={collapsed}
                              animate={unfolded}
                              exit={collapsed}
                              transition={transition}
                              className="overflow-hidden"
                            >
                              <div className="space-y-4 px-4 py-3">
                                {item.groups.map((group) => (
                                  <div key={group.title}>
                                    <p className="text-xs font-semibold text-black/55">
                                      {group.title}
                                    </p>
                                    <ul className="mt-1">
                                      {group.links.map((link) => (
                                        <li key={link.href}>
                                          <Link
                                            href={link.href}
                                            onClick={closeAll}
                                            className={`flex items-center gap-3 rounded-xl py-2.5 text-sm font-medium text-black/75 ${focusRing}`}
                                          >
                                            <SubmenuLabel link={link} />
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                                {item.footerLink ? (
                                  <Link
                                    href={item.footerLink.href}
                                    onClick={closeAll}
                                    className={`block rounded-xl bg-white px-3 py-2.5 text-center text-sm font-semibold ${focusRing}`}
                                  >
                                    {item.footerLink.label}
                                  </Link>
                                ) : null}
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href="/pdf/CV-delanier.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-full border border-black/10 px-4 py-3 text-center text-sm font-medium ${focusRing}`}
                  >
                    Voir mon CV
                  </a>
                  <a
                    href="mailto:delanierlucas@gmail.com"
                    className={`rounded-full bg-black px-4 py-3 text-center text-sm font-medium text-white ${focusRing}`}
                  >
                    Me contacter
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </nav>
  );
}
