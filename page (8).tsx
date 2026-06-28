import { PageHero, SectionHeading } from "@/components/page-shell";

const roles = [
  { title: "Live Operations", copy: "Help shape ongoing content, events, and player-facing updates." },
  { title: "Game Design", copy: "Contribute to gameplay systems, experience pacing, and new features." },
  { title: "Community", copy: "Support player engagement, events, and long-term community growth." },
];

export default function CareersPage() {
  return (
    <div className="bg-[color:var(--background)] text-[color:var(--foreground)]">
      <PageHero
        eyebrow="Careers"
        title="A cleaner view of the studio’s current opportunities and direction."
        description="The careers page now reads like a straightforward overview rather than a high-gloss recruitment pitch."
      />
      <section className="px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl space-y-8">
          <SectionHeading
            eyebrow="Open roles"
            title="Support the studio as it builds and grows its live game experiences."
            description="The focus stays on the work and the impact, with a clear and compact structure."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {roles.map((role) => (
              <article key={role.title} className="rounded-[1.25rem] border border-[color:var(--border)] bg-[color:var(--card)] p-6">
                <h3 className="text-xl font-semibold">{role.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{role.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
