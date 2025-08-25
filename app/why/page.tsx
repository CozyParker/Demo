import Section from '../../components/Section';

export const metadata = {
  title: 'Why',
  description: 'Why we do things',
};

export default function Why() {
  return (
    <>
      <Section title="Problem">
        <p className="max-w-3xl text-neutral-300">
          Founders lack consistent execution partners, guidance, and credible
          support.
        </p>
      </Section>
      <Section title="Approach">
        <p className="max-w-3xl text-neutral-300">
          AI planning + intrapreneur marketplace + credits; human-centric,
          sustainable growth.
        </p>
      </Section>
      <Section title="Outcomes">
        <p className="max-w-3xl text-neutral-300">
          Faster validation, structured execution, community learning loops.
        </p>
      </Section>
    </>
  );
}
