import { PageHero, SectionHeading } from "@/components/page-shell";

export default function AboutPage() {
  return (
    <div className="bg-[color:var(--background)] text-[color:var(--foreground)]">
      <PageHero
        eyebrow="About"
        title="A compact studio profile built around live worlds and community focus."
        description="The about page keeps the tone direct and simple while presenting the studio clearly."
      />
      <section className="px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl space-y-8">
          <SectionHeading
            eyebrow="Studio focus"
            title="Building interactive worlds with consistent updates and a strong community presence."
            description="The aim is to communicate the studio’s identity without relying on oversized statements or decorative framing."
          />
          <div className="rounded-[1.25rem] border border-[color:var(--border)] bg-[color:var(--card)] p-6 text-sm leading-8 text-[color:var(--muted)]">
            Extreme creates playful, live-service game experiences with a strong emphasis on community, regular updates, and clear communication.
          </div>
        </div>
      </section>
    </div>
  );
}
