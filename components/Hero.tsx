import CTA from './CTA';
import GradientText from './GradientText';

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-32 text-center">
      <h1 className="mb-6 text-4xl font-extrabold leading-tight md:text-6xl">
        Build faster with <GradientText>AI + intrapreneurs</GradientText>.
      </h1>
      <p className="mx-auto mb-8 max-w-2xl text-lg text-neutral-300">
        Roognis is an AI-driven ecosystem that matches your idea with doers—and powers execution with a credit-based economy.
      </p>
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
        <CTA href="https://discord.gg/7AsRYpv2">Join the Community</CTA>
        <CTA href="/wishlist#list" variant="secondary">
          See Wishlist
        </CTA>
      </div>
    </section>
  );
}
