import React from "react";
import { ProjectItem } from "@/data/projects";

export function ProjectPreviewGraphic({ project }: { project: ProjectItem }) {
  const domain = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `${project.id}.cozinexa.app`;

  if (project.image) {
    return (
      <div
        className="flex h-full w-full flex-col justify-center overflow-hidden p-3 sm:p-4 select-none"
        style={{
          background: `radial-gradient(circle at 80% 15%, ${project.accentColor}66, transparent 60%), linear-gradient(155deg, #0b1021 0%, #111827 100%)`,
        }}
      >
        {/* Sleek Browser Window Frame so widescreen screenshots never crop */}
        <div className="overflow-hidden rounded-xl border border-white/15 bg-[#090d1a] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-3 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/90" />
              <span className="h-2 w-2 rounded-full bg-amber-400/90" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
            </div>
            <span className="truncate px-2 text-[10px] font-medium text-white/75">
              {domain}
            </span>
            <span className="rounded bg-[#28f67a]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#28f67a]">
              LIVE
            </span>
          </div>
          <div className="w-full overflow-hidden bg-slate-950">
            <img
              src={project.image}
              alt={project.title}
              className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-5 text-white select-none"
      style={{
        background: `radial-gradient(circle at 85% 15%, ${project.accentColor}cc, transparent 55%), linear-gradient(145deg, #0b1021 0%, #111827 100%)`,
      }}
    >
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/90" />
          <span className="h-2 w-2 rounded-full bg-amber-400/90" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/90" />
        </div>
        <span className="truncate px-2 text-[11px] font-medium text-white/70">
          {domain}
        </span>
        <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold">
          {project.isLiveProject ? "LIVE" : "BLUEPRINT"}
        </span>
      </div>
    </div>
  );
}
