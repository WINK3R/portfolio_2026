import type { Metadata } from "next";
import { PageLayout } from "@/components/page-layout";
import { SkillGroups, SkillsMatrixLink } from "@/components/skills-section";

export const metadata: Metadata = {
  title: "Mes compétences | Lucas Delanier",
  description:
    "Mes dix compétences, réparties entre cinq compétences techniques et cinq compétences humaines.",
};

export default function SkillsPage() {
  return (
    <PageLayout
      eyebrow="Savoir-faire & savoir-être"
      title="Mes compétences"
      description="Dix compétences, cinq techniques et cinq humaines, avec un accès direct à chaque fiche détaillée."
      actions={<SkillsMatrixLink />}
    >
      <SkillGroups headingLevel="h2" />
    </PageLayout>
  );
}
