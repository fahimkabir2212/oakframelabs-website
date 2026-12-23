import type { Metadata } from "next";
import { ContactForm } from "@/features/contact";
import light from "@/shared/assets/light.webp";
import { Lead, PageHero } from "@/shared/components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Oakframe Labs about your software project.",
};

export default function Page() {
  return (
    <PageHero
      image={light}
      flip
      sizeClass="pt-[120px] sm:min-h-[760px]"
      contentClass="grid grid-cols-1 content-center gap-x-[clamp(40px,6.7vw,96px)] gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]"
    >
      <div className="flex flex-col gap-6">
        <h1 className="max-w-[420px]">Tell us about your project</h1>
        <Lead className="max-w-[380px]">
          Share what you want to build. We’ll reply with questions, an outline plan and next steps.
        </Lead>
      </div>
      <ContactForm />
    </PageHero>
  );
}
