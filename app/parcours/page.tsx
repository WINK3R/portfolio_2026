import type { Metadata } from "next";
import { JourneyLegend, JourneyTimeline } from "@/components/journey-section";
import { PageLayout } from "@/components/page-layout";

export const metadata: Metadata = {
  title: "Mon parcours | Lucas Delanier",
  description:
    "Mes expériences professionnelles et mes formations, de la plus récente à la plus ancienne.",
};

export default function JourneyPage() {
  return (
    <PageLayout
      eyebrow="Formation & expérience"
      title="Mon parcours"
      description="Mes étapes les plus récentes en premier, de la formation aux expériences qui ont façonné mon profil."
      actions={<JourneyLegend />}
    >
      <JourneyTimeline />
    </PageLayout>
  );
}
