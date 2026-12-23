import type { Metadata } from "next";
import { ContactForm } from "@/features/contact";
import light from "@/shared/assets/light.webp";
import { PageHero } from "@/shared/components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Oakframe Labs about your software project.",
};

export default function Page() {
  return (
    <PageHero name="contact" image={light} flip>
      <div className="contact-text">
        <h1>Tell us about your project</h1>
        <p className="lead">
          Share what you want to build. We’ll reply with questions, an outline plan and next steps.
        </p>
      </div>
      <ContactForm />
    </PageHero>
  );
}
