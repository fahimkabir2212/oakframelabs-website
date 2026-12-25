import { ContactForm } from "@/features/contact";
import { Lead, PageHero } from "@/shared/components/page-hero";
import { pageMetadata } from "@/shared/seo/metadata";
import { BreadcrumbStructuredData } from "@/shared/seo/structured-data";

export const metadata = pageMetadata({
  title: "Start your software project",
  description:
    "Tell us about the web platform, mobile app or AI tool you want to build. We’ll reply with questions, an outline plan and next steps.",
  path: "/contact",
});

export default function Page() {
  return (
    <>
      <BreadcrumbStructuredData trail={[{ name: "Contact", path: "/contact" }]} />
      <PageHero
        sizeClass="min-h-svh pt-18"
        contentClass="grid grid-cols-1 content-center pt-12 sm:pt-8 gap-x-[clamp(40px,6.7vw,96px)] gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
      >
        <div className="flex flex-col gap-6">
          <h1 className="max-w-[420px]">Tell us about your project</h1>
          <Lead className="max-w-[380px]">
            Share what you want to build. We’ll reply with questions, an outline plan and next steps.
          </Lead>
        </div>
        <ContactForm />
      </PageHero>
    </>
  );
}
