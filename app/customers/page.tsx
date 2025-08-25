import Section from '../../components/Section';
import CTA from '../../components/CTA';
import GradientText from '../../components/GradientText';

export const metadata = {
  title: 'Customers',
  description: 'Who we serve',
};

export default function Customers() {
  return (
    <>
      <Section title="Segments">
        <div className="space-y-12">
          <div>
            <h3 className="mb-2 text-xl font-semibold">
              <GradientText>Aspiring founders</GradientText>
            </h3>
            <p className="mb-1 text-neutral-300">
              Pains: Need guidance and hands-on help to validate ideas.
            </p>
            <p className="mb-1 text-neutral-300">
              Roognis value: AI planning + community execution partners.
            </p>
            <p className="mb-4 text-neutral-300">
              Key features: Lean plan generator, intrapreneur matching.
            </p>
            <CTA href="/wishlist" variant="secondary">
              Join the Waitlist
            </CTA>
          </div>
          <div>
            <h3 className="mb-2 text-xl font-semibold">
              <GradientText>Intrapreneurs & freelancers</GradientText>
            </h3>
            <p className="mb-1 text-neutral-300">
              Pains: Finding meaningful gigs and trusted clients.
            </p>
            <p className="mb-1 text-neutral-300">
              Roognis value: Marketplace with credit-based trust.
            </p>
            <p className="mb-4 text-neutral-300">
              Key features: Profiles, reviews, credit economy.
            </p>
            <CTA href="/wishlist" variant="secondary">
              Join the Waitlist
            </CTA>
          </div>
          <div>
            <h3 className="mb-2 text-xl font-semibold">
              <GradientText>Student clubs & incubators</GradientText>
            </h3>
            <p className="mb-1 text-neutral-300">
              Pains: Lack of curricula and execution frameworks.
            </p>
            <p className="mb-1 text-neutral-300">
              Roognis value: Ready-to-run learning hub and challenge templates.
            </p>
            <p className="mb-4 text-neutral-300">
              Key features: Case decks, live clinics, templates.
            </p>
            <CTA href="/wishlist" variant="secondary">
              Join the Waitlist
            </CTA>
          </div>
          <div>
            <h3 className="mb-2 text-xl font-semibold">
              <GradientText>SMEs</GradientText>
            </h3>
            <p className="mb-1 text-neutral-300">
              Pains: Limited resources to test and adopt digital tools.
            </p>
            <p className="mb-1 text-neutral-300">
              Roognis value: Affordable intrapreneur talent and AI planning.
            </p>
            <p className="mb-4 text-neutral-300">
              Key features: Experiment backlog, milestone planner.
            </p>
            <CTA href="/wishlist" variant="secondary">
              Join the Waitlist
            </CTA>
          </div>
        </div>
      </Section>
    </>
  );
}
