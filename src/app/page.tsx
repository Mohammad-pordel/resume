import ScrollExperience from "@/features/scroll-experience/components/ScrollExperience";
import PersonalIntroduction from "@/components/home/PersonalIntroduction";
import PageSections from "@/features/scroll-experience/components/PageSections";
import SiteHeader from "@/components/layout/SiteHeader";

export default function Home() {
  return (
    <main className="bg-[#0a1016]">
      <SiteHeader />
      <ScrollExperience />
      <PersonalIntroduction />
      <PageSections />
    </main>
  );
}
