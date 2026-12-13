import Link from "next/link";
import { NavigationBar } from "@/components/navigation-bar";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white text-black">
      <NavigationBar />
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <h1 className="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
          Page introuvable
        </h1>
        <p className="mt-5 text-lg leading-8 text-black/60">
          Cette page n&apos;existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-black/85"
        >
          Revenir à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
