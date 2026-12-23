import { HomeHero, HowWeWork, JoinTeam, OurProducts, SelectedWork, Services } from "@/features/home";
import { PageTransition } from "@/shared/components/page-transition";

export default function Page() {
  return (
    <>
      <HomeHero />
      <PageTransition>
        <Services />
        <SelectedWork />
        <OurProducts />
        <HowWeWork />
        <JoinTeam />
      </PageTransition>
    </>
  );
}
