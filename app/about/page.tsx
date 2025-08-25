import Section from '../../components/Section';
import Card from '../../components/Card';

export const metadata = {
  title: 'About',
  description: 'About Roognis',
};

export default function About() {
  return (
    <>
      <Section title="Mission">
        <p className="max-w-3xl text-neutral-300">
          We aim to support 100 startups in five years by bridging knowledge,
          execution, and growth.
        </p>
      </Section>
      <Section title="Story">
        <p className="max-w-3xl text-neutral-300">
          Roognis began with LinkedIn book-review posts and insight threads. As
          the community grew, it evolved into an AI platform where founders meet
          intrapreneurs to launch and scale ideas.
        </p>
      </Section>
      <Section title="Principles">
        <div className="grid gap-6 md:grid-cols-3">
          <Card title="Simple">Clarity beats complexity in every plan and interaction.</Card>
          <Card title="Practical">Tools and content grounded in real-world execution.</Card>
          <Card title="Insightful">We learn and share insights that move founders forward.</Card>
        </div>
      </Section>
      <Section title="Team">
        <p className="text-neutral-300">Team coming soon.</p>
      </Section>
    </>
  );
}
