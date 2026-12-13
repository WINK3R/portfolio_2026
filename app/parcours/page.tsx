import type { Metadata } from "next";
import { JourneySection } from "@/components/journey-section";
import { NavigationBar } from "@/components/navigation-bar";

export const metadata: Metadata = {
  title: "Mon parcours | Lucas Delanier",
  description:
    "Mes expériences professionnelles et mes formations, de la plus récente à la plus ancienne.",
};

export default function JourneyPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <NavigationBar />
      <div className="pt-16">
        <JourneySection headingLevel="h1" />
      </div>
    </main>
  );
}
