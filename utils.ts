import Link from "next/link";
import { PageHero, SectionHeading } from "@/components/page-shell";

const games = [
  {
    title: "Pet Simulator 99!",
    status: "Live",
    description: "A huge social adventure with live events, collectibles, and regular world updates.",
  },
  {
    title: "BIG Paintball 2!",
    status: "Live",
    description: "A fast multiplayer shooter built around movement, rounds, and quick play sessions.",
  },
  {
    title: "Pet Simulator X!",
    status: "Live",
    description: "A collector-focused game with deep progression and an active community.",
  },
  {
    title: "PETS GO!",
    status: "Upcoming",
    description: "A playful social world shaped by creativity, events, and lighter progression loops.",
  },
];

export default function GamesPage() {
  return (
    <div className="bg-[color:var(--background)] text-[color:var(--foreground)]">
      <PageHero
        eyebrow="Games"
        title="A compact view of the current studio lineup."
        description="The games page now gives each release a simple, direct presence with lightweight details and clear status cues."
      />
      <section className="px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl space-y-8">
          <SectionHeading
            eyebrow="Current lineup"
            title="Playful worlds, live services, and frequent updates."
            description="Each title is presented with just enough context to feel informative without becoming overly promotional."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {games.map((game) => (
              <article key={game.title} className="rounded-[1.25rem] border border-[color:var(--border)] bg-[color:var(--card)] p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">{game.title}</h3>
                  <span className="rounded-full border border-[color:var(--border)] px-2.5 py-1 text-[10px] uppercase tracking-[0.3em] text-[color:var(--accent)]">
                    {game.status}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{game.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
