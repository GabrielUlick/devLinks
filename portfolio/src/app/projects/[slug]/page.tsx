import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/sections/ProjectDetailPage";
import projects from "@/content/projects/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.id === resolvedParams.slug);

  if (!project) {
    return {
      title: "Projeto não encontrado",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "website",
      images: project.images?.hero ? [{ url: project.images.hero }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: project.images?.hero ? [project.images.hero] : [],
    },
    other: {
      "project:category": project.category,
      "project:stack": project.stack.join(", "),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.id === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailPage project={project} />;
}