import type { Metadata } from "next";
import { PageLayout } from "@/components/page-layout";
import { SkillsRadar } from "@/components/skills-radar";

export const metadata: Metadata = {
  title: "Matrice de compétences | Lucas Delanier",
  description:
    "Vue d'ensemble de mes compétences techniques et humaines, représentées selon leur niveau de maîtrise.",
};

export default function SkillsMatrixPage() {
  return (
    <PageLayout
      eyebrow="Vue d'ensemble"
      title="Ma matrice de compétences"
      description="Cette représentation met en perspective mes compétences techniques et humaines. Chaque axe correspond à une compétence évaluée sur une échelle de cinq niveaux."
    >
      <div className="rounded-[32px] bg-white p-4 shadow-[0_28px_80px_rgba(0,0,0,0.07)] ring-1 ring-black/6 sm:rounded-[44px] sm:p-8 lg:p-10">
        <SkillsRadar />
      </div>
    </PageLayout>
  );
}
