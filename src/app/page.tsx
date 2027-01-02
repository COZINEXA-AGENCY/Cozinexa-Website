import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { SolutionsShowcaseSection } from "@/components/home/SolutionsShowcaseSection";
import { CrmAboutSection } from "@/components/home/CrmAboutSection";
import { LatestWorkSection } from "@/components/home/LatestWorkSection";
import { AboutAgencySection } from "@/components/home/AboutAgencySection";
import { ProjectMarqueeSection } from "@/components/home/ProjectMarqueeSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { TechnologiesSection } from "@/components/home/TechnologiesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ContactSplitSection } from "@/components/home/ContactSplitSection";
import { MainFooter } from "@/components/layout/MainFooter";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SolutionsShowcaseSection />
      <CrmAboutSection />
      <LatestWorkSection />
      <AboutAgencySection />
      <ProjectMarqueeSection />
      <WhyChooseUsSection />
      <TechnologiesSection />
      <TestimonialsSection />
      <ContactSplitSection />
      <MainFooter hasOverlap />
    </>
  );
}
