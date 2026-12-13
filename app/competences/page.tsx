import type { Metadata } from "next";
import { NavigationBar } from "@/components/navigation-bar";
import { SkillsSection } from "@/components/skills-section";

export const metadata: Metadata = {
  title: "Mes compétences | Lucas Delanier",
  description:
    "Mes dix compétences, réparties entre cinq compétences techniques et cinq compétences humaines.",
};

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <NavigationBar />
      <SkillsSection headingLevel="h1" />
    </main>
  );
}
