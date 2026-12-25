import { ButtonLink } from "./button";
import { Lead, PageHero } from "./page-hero";

export function NotFoundHero() {
  return (
    <PageHero>
      <h1 className="max-w-[560px]">Page not found</h1>
      <Lead>The page you are looking for does not exist or has moved.</Lead>
      <div className="flex pt-2">
        <ButtonLink href="/">Back to the home page</ButtonLink>
      </div>
    </PageHero>
  );
}
