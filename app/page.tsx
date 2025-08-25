import Hero from "../components/Hero";
import Section from "../components/Section";
import Card from "../components/Card";
import CTA from "../components/CTA";
import GradientText from "../components/GradientText";
import Script from "next/script";

export const metadata = {
  title: "Home",
};

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Roognis",
    url: "https://roognis.netlify.app",
    sameAs: ["https://www.linkedin.com/company/roognis"],
  };

  return (
    <>
      <Hero />
      <Section title="Value we bring">
        <div className="grid gap-8 md:grid-cols-3">
          <Card title="Plan with AI">
            Turn ideas into lean, testable plans in minutes.
          </Card>
          <Card title="Build with Intrapreneurs">
            Find skilled doers ready to execute—product, design, growth, ops.
          </Card>
          <Card title="Grow with Credits">
            Earn, spend, and convert credits to keep momentum and trust high.
          </Card>
        </div>
      </Section>
      <Section title="How it works">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="text-center">
            <h3 className="mb-2 font-semibold">Learn</h3>
            <p className="text-sm text-neutral-300">
              Dive into AI-guided content and community insights.
            </p>
          </div>
          <div className="text-center">
            <h3 className="mb-2 font-semibold">Match</h3>
            <p className="text-sm text-neutral-300">
              Connect with vetted intrapreneurs ready to build.
            </p>
          </div>
          <div className="text-center">
            <h3 className="mb-2 font-semibold">Execute</h3>
            <p className="text-sm text-neutral-300">
              Use credits to plan, build, and grow sustainably.
            </p>
          </div>
        </div>
      </Section>
      <Section title="Built with founders, for founders.">
        <div className="flex items-center justify-center space-x-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <svg
              key={i}
              width="80"
              height="24"
              className="text-neutral-700"
              aria-label="placeholder logo"
            >
              <rect width="80" height="24" fill="currentColor" />
            </svg>
          ))}
        </div>
      </Section>
      <Section title="Empowering Startups with AI-Driven Knowledge">
        <p className="max-w-3xl text-neutral-300">
          We build knowledge around AI because it transforms how startup
          ecosystems are born and scaled. By combining entrepreneurial vision
          with AI-powered insights, founders and intrapreneurs can move beyond
          guesswork into structured, data-informed decision-making. Knowledge in
          AI enables us to design smarter business models, predict market
          trends, optimize resource allocation, and foster collaborations that
          are sustainable. In a world where speed and precision define success,
          AI becomes the foundation of an ecosystem where ideas don’t just
          survive—they thrive.
        </p>
      </Section>
      <Section>
        <div className="mx-auto max-w-3xl rounded-lg bg-gradient-to-r from-cyan-400 to-emerald-400 p-[1px]">
          <div className="rounded-lg bg-neutral-950 p-8 text-center">
            <h3 className="mb-4 text-2xl font-bold">
              AI-powered support for founders & intrapreneurs.
            </h3>
            <CTA href="https://discord.gg/7AsRYpv2">Join the Community</CTA>
          </div>
        </div>
      </Section>
      <Script
        id="ld-json"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
