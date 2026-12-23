import { Challenges } from "@/components/sections/Challenges";
import { Community } from "@/components/sections/Community";
import { Exercises } from "@/components/sections/Exercises";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { SectionReveal } from "@/components/ui/SectionReveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Challenges />
      <Community />
      <Exercises />
      <Faq />
      <FinalCta />
      <SectionReveal />
    </>
  );
}
