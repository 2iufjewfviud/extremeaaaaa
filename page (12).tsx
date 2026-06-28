import { PageHero, SectionHeading } from "@/components/page-shell";

const channels = [
  { name: "Discord", copy: "Join recurring updates, community events, and developer conversations." },
  { name: "Twitter", copy: "Follow quick news drops, announcements, and studio moments." },
  { name: "YouTube", copy: "Watch trailers, highlights, and behind-the-scenes content." },
  { name: "Roblox", copy: "Stay connected to the games and the live experiences that keep evolving." },
];

export default function CommunityPage() {
  return (
    <div className="bg-[color:var(--background)] text-[color:var(--foreground)]">
      <PageHero
        eyebrow="Community"
        title="A simple place to keep up with the people behind the worlds."
        description="The community page now focuses on direct connection points and the kinds of updates players actually look for."
      />
      <section className="px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl space-y-8">
          <SectionHeading
            eyebrow="Join the conversation"
            title="Find the places where updates, events, and community moments happen."
            description="This section keeps the experience lightweight and announcement-driven, matching the broader site tone."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {channels.map((channel) => (
              <article key={channel.name} className="rounded-[1.25rem] border border-[color:var(--border)] bg-[color:var(--card)] p-6">
                <h3 className="text-xl font-semibold">{channel.name}</h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{channel.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
