import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n";
import { StudyBackdrop } from "@/components/StudyBackdrop";
import { Preloader } from "@/components/Preloader";
import { Hero } from "@/components/landing/Hero";
import { StatsStrip } from "@/components/landing/StatsStrip";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { SubjectsGrid } from "@/components/landing/SubjectsGrid";
import { ProductPreview } from "@/components/landing/ProductPreview";
import { Features } from "@/components/landing/Features";
import { LeaderboardPreview } from "@/components/landing/LeaderboardPreview";
import { SubjectsCarousel } from "@/components/landing/SubjectsCarousel";
import { Faq } from "@/components/landing/Faq";
import { CtaBanner } from "@/components/landing/CtaBanner";

export const instant = false;

export default async function LandingPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale)) {
    notFound();
  }

  return (
    <div className="relative z-10 min-h-screen overflow-x-hidden">
      <StudyBackdrop />
      <Preloader />
      <Hero />
      <StatsStrip />
      <HowItWorks />
      <SubjectsGrid />
      <ProductPreview />
      <Features />
      <LeaderboardPreview />
      <SubjectsCarousel />
      <Faq />
      <CtaBanner />
    </div>
  );
}
