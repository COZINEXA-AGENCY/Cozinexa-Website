import React from "react";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { StarBorderButton } from "@/components/ui/StarBorderButton";
import { ScrollVelocityMarquee } from "@/components/ui/ScrollVelocityMarquee";

const PIPELINE_ROWS = [
  { name: "GharDilaDo Portal", stage: "Live PropTech", status: "Production" },
  { name: "SHADENZA SaaS", stage: "Dual Portals", status: "Production" },
  { name: "Lib24 Booking", stage: "Owner Dashboard", status: "Launched" },
  { name: "GarbaMitra App", stage: "5-City Match", status: "Production" },
];

export function CrmAboutSection() {
  return (
    <section className="bg-white pt-10 pb-36">
      <div className="container-1290">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mx-auto w-full max-w-[330px] overflow-hidden rounded-[20px] border border-[#031be1]/12 bg-[#0a1345] p-5 text-white shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#28f67a]" />
                  <span className="font-heading text-[13px] font-bold">
                    CoziNexa Systems
                  </span>
                </div>
                <span className="rounded-full bg-[#28f67a]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#28f67a]">
                  Live Stack
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {PIPELINE_ROWS.map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5"
                  >
                    <div>
                      <div className="font-heading text-[13px] font-bold text-white">
                        {row.name}
                      </div>
                      <div className="text-[11px] text-white/65">{row.stage}</div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[#28f67a]">
                      <CheckCircle2 className="h-3 w-3" />
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-heading text-[32px] leading-[1.2] font-bold text-[#111111] sm:text-[40px] lg:text-[44px]">
              Streamline Operations with Custom CRM, ERP &amp; Business Portals
            </h2>
            <p className="mt-5 max-w-[680px] text-[16px] leading-[1.85] text-[#696969]">
              Stop losing leads in scattered spreadsheets. At CoziNexa, we build tailored internal dashboards, role-based portals, automated billing systems, and real-time analytics tools that keep your entire team aligned.
            </p>
            <div className="mt-7">
              <StarBorderButton href="/custom-software-development">
                <span>Know More</span>
                <ArrowUpRight className="h-4 w-4 text-[#28f67a]" />
              </StarBorderButton>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Kinetic Text Marquee */}
      <div className="mt-16">
        <ScrollVelocityMarquee />
      </div>
    </section>
  );
}
