import type { Metadata } from "next";
import { ProjectGridClient } from "@/components/projects/ProjectGridClient";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore live production websites, mobile apps, and SaaS platforms engineered by CoziNexa — GharDilaDo, SHADENZA, Lib24, and GarbaMitra.",
  alternates: {
    canonical: "/project-grid",
  },
};

export default function ProjectGridPage() {
  return <ProjectGridClient />;
}
