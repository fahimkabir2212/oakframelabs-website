import Link from "next/link";
import { ButtonLink } from "@/shared/components/button";

/** The soft lights of the animated gradient. Their colours and pace are in home-hero.css. */
const lights = ["navy", "sky", "left", "blue", "teal", "orange"];

export function HomeHero() {
  return (
    <section className="hero home">
      <div className="glow" aria-hidden="true">
        {lights.map((light) => (
          <i key={light} className={light} />
        ))}
      </div>
      <div className="hero-inner">
        <h1>We design and build custom software</h1>
        <div className="hero-row">
          <div className="hero-copy">
            <p>
              Oakframe Labs is a software firm. We build web platforms, mobile apps and AI tools for
              our clients
            </p>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 12h17M13 5l7 7-7 7" />
            </svg>
            <p>Alongside software products of our own</p>
          </div>
          <div className="hero-actions">
            <ButtonLink href="/work">See our work</ButtonLink>
            <Link className="text-link" href="/products">
              Our products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
