import Section from '../../components/Section';

export const metadata = {
  title: 'Wishlist',
  description: 'Wishlist for Roognis services',
};

export default function Wishlist({
  searchParams,
}: {
  searchParams: { success?: string };
}) {
  const success = searchParams.success;
  return (
    <>
      <Section id="list" title="Wishlist">
        <div className="space-y-8">
          <div>
            <h3 className="mb-2 font-semibold">AI Planning Tools</h3>
            <ul className="list-disc pl-5 text-sm text-neutral-300">
              <li>idea canvas</li>
              <li>lean plan generator</li>
              <li>risk register</li>
              <li>experiment backlog</li>
              <li>milestone planner</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 font-semibold">Intrapreneur Marketplace</h3>
            <ul className="list-disc pl-5 text-sm text-neutral-300">
              <li>profiles</li>
              <li>skills</li>
              <li>hourly/credit rates</li>
              <li>escrow-like credit holds</li>
              <li>review system</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 font-semibold">Credits & Economy</h3>
            <ul className="list-disc pl-5 text-sm text-neutral-300">
              <li>earn/spend credits</li>
              <li>conversion rules</li>
              <li>tiers (free vs premium)</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 font-semibold">Learning Hub</h3>
            <ul className="list-disc pl-5 text-sm text-neutral-300">
              <li>book reviews</li>
              <li>case decks</li>
              <li>live clinics</li>
              <li>templates</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 font-semibold">Community & Gamification</h3>
            <ul className="list-disc pl-5 text-sm text-neutral-300">
              <li>challenges</li>
              <li>badges</li>
              <li>auctions (e.g., “intrapreneur auctions”)</li>
              <li>leaderboards</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 font-semibold">Ops & Growth</h3>
            <ul className="list-disc pl-5 text-sm text-neutral-300">
              <li>CRM lite</li>
              <li>task boards</li>
              <li>OKR tracker</li>
              <li>integration stubs (Notion, Slack, Git)</li>
            </ul>
          </div>
        </div>
      </Section>
      <Section title="Feature request">
        {success ? (
          <p className="text-neutral-300">Thanks for your request!</p>
        ) : (
          <form
            name="feature-wishlist"
            method="POST"
            data-netlify="true"
            action="/wishlist?success=true"
            className="mx-auto max-w-xl space-y-4"
          >
            <input type="hidden" name="form-name" value="feature-wishlist" />
            <div>
              <label htmlFor="name" className="mb-1 block text-sm">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="w-full rounded-md bg-neutral-900 p-2 text-white"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                className="w-full rounded-md bg-neutral-900 p-2 text-white"
              />
            </div>
            <div>
              <label htmlFor="role" className="mb-1 block text-sm">
                Role
              </label>
              <select
                id="role"
                name="role"
                className="w-full rounded-md bg-neutral-900 p-2 text-white"
              >
                <option>Founder</option>
                <option>Intrapreneur</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm">
                What should we build?
              </label>
              <textarea
                id="message"
                name="message"
                required
                className="w-full rounded-md bg-neutral-900 p-2 text-white"
              />
            </div>
            <div>
              <label htmlFor="priority" className="mb-1 block text-sm">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                className="w-full rounded-md bg-neutral-900 p-2 text-white"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                className="h-4 w-4 rounded"
              />
              <label htmlFor="consent" className="text-sm">
                I agree to receive communications from Roognis.
              </label>
            </div>
            <button
              type="submit"
              className="rounded-md bg-gradient-to-r from-cyan-400 to-emerald-400 px-6 py-3 text-sm font-medium text-black"
            >
              Submit
            </button>
          </form>
        )}
      </Section>
    </>
  );
}
