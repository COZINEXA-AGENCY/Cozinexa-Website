import React from "react";
import { ProjectItem } from "@/data/projects";

export function ProjectPreviewGraphic({ project }: { project: ProjectItem }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 text-white select-none"
      style={{
        background: `radial-gradient(circle at 85% 15%, ${project.accentColor}cc, transparent 55%), linear-gradient(145deg, #0b1021 0%, #111827 100%)`,
      }}
    >
      {/* Top browser chrome mockup */}
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/90" />
          <span className="h-2 w-2 rounded-full bg-amber-400/90" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
        </div>
        <span className="truncate px-2 text-[11px] font-medium text-white/70">
          {project.liveUrl
            ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
            : `${project.id}.cozinexa.app`}
        </span>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold">
          {project.isLiveProject ? "LIVE" : "BLUEPRINT"}
        </span>
      </div>

      {/* Live SaaS UI Preview Card (Zero Skeleton Bars) */}
      <div className="my-auto grid grid-cols-12 gap-2.5 pt-3">
        <div className="col-span-7 flex flex-col justify-between rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-md">
          <div>
            <div
              className="mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase"
              style={{ backgroundColor: project.accentColor }}
            >
              {project.category}
            </div>
            <div className="font-heading text-[13px] leading-snug font-bold text-white line-clamp-2">
              {project.shortTag}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-md bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#111111]">
              {project.isLiveProject ? "Live Site" : "Preview UI"}
            </span>
            <span className="rounded-md border border-white/30 px-2 py-1 text-[10px] font-semibold text-white/90">
              Responsive
            </span>
          </div>
        </div>
        <div className="col-span-5 flex flex-col justify-between gap-2">
          <div className="flex flex-1 flex-col justify-between rounded-xl border border-white/15 bg-white/8 p-2.5">
            <span className="text-[10px] font-semibold text-white/65 uppercase">
              Performance
            </span>
            <div className="font-heading text-[18px] font-extrabold text-[#28f67a]">
              99.4%
            </div>
            <span className="text-[10px] text-white/75">Production Ready</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {project.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-black/50 px-1.5 py-0.5 text-[10px] font-medium text-white/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="h-8" />
    </div>
  );
}
