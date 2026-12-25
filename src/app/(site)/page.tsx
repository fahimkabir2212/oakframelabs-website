import { HomeHero, HowWeWork, JoinTeam, OurProducts, SelectedWork, Services } from "@/features/home";
import { PageTransition } from "@/shared/components/page-transition";
import { site } from "@/shared/config/site";
import { pageMetadata } from "@/shared/seo/metadata";

export const metadata = pageMetadata({
  title: "Custom software development company",
  description: site.description,
  path: "/",
});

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
