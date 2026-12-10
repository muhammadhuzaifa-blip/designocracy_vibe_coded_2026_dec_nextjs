import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { Services } from "@/components/home/Services";
import { Reviews } from "@/components/home/Reviews";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Work } from "@/components/home/Work";
import { Team } from "@/components/home/Team";
import { Plans } from "@/components/home/Plans";
import { WhyUs } from "@/components/home/WhyUs";
import { SiteReview } from "@/components/home/SiteReview";
import { Faq } from "@/components/home/Faq";
import { Blog } from "@/components/home/Blog";
import { SkipLink } from "@/components/site/SkipLink";
import { AnnouncementTicker } from "@/components/site/AnnouncementTicker";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { MobileMenu } from "@/components/site/MobileMenu";
import { MobileDock } from "@/components/site/MobileDock";
import { ReplyStatus } from "@/components/site/ReplyStatus";
import { MobileBar } from "@/components/site/MobileBar";
import { HomeEnhancements } from "@/components/home/HomeEnhancements";

export function HomePage() {
  return (
    <>
      <SkipLink />
      <AnnouncementTicker />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Problem />
        <Services />
        <Reviews />
        <HowItWorks />
        <Work />
        <Team />
        <Plans />
        <WhyUs />
        <SiteReview />
        <Faq />
        <Blog />
      </main>
      <SiteFooter />
      <MobileMenu />
      <MobileDock />
      <ReplyStatus />
      <MobileBar />
      <HomeEnhancements />
    </>
  );
}
