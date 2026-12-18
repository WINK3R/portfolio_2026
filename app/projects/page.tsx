import type { Metadata } from "next";
import { PageLayout } from "@/components/page-layout";
import { ProjectCard } from "@/components/projects-section";
import { allProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Mes réalisations | Lucas Delanier",
  description: "Mes six réalisations, avec un accès à chaque fiche projet.",
};

export default function ProjectsPage() {
  return (
    <PageLayout
      eyebrow="Projets & contributions"
      title="Mes réalisations"
      description="Six réalisations regroupées sur une page commune, avec un accès direct à chaque fiche projet et une lecture pensée comme un portfolio structuré."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {allProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            slug={project.slug}
            title={project.title}
            description={project.shortDescription}
            image={project.coverImage}
            video={project.coverVideo}
            videoPoster={project.coverVideoPoster}
            logo={project.logo}
          />
        ))}
      </div>
    </PageLayout>
  );
}
