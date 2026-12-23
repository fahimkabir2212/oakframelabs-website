import { HomeHero, HowWeWork, JoinTeam, OurProducts, SelectedWork, Services } from "@/features/home";

export default function Page() {
  return (
    <>
      <HomeHero />
      <Services />
      <SelectedWork />
      <OurProducts />
      <HowWeWork />
      <JoinTeam />
    </>
  );
}
