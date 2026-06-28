import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const posts = {
  "world-cup": {
    title: "WORLD CUP! ⚽",
    category: "Pet Simulator 99",
    date: "June 27, 2026",
    heroImage:
      "https://bigblog-storage.s3.us-east-1.amazonaws.com/thumbnail_PS_99_soccer_event_6ae144d669.png",
    galleryImages: [
      "https://biggames.io/game-thumbnails/ps99.webp",
      "https://biggames.io/game-thumbnails/bp2.webp",
      "https://biggames.io/game-thumbnails/psx.webp",
    ],
    kicker: "The WORLD CUP kicks off, and the spotlight is yours.",
    intro:
      "Charge your strike, line up the net, then yeet for limited pets, huge rewards, and a fresh event loop that keeps the pitch moving.",
    sections: [
      {
        title: "Kick the Pet",
        body:
          "Score goals, earn Soccer Coins, and keep your momentum going with a mix of skill-based shots and reward-heavy streaks.",
      },
      {
        title: "Around the World",
        body:
          "The event tours five zones, each with a stronger challenge and a better payoff the farther you push your kick.",
      },
      {
        title: "New pets",
        body:
          "The update brings new limited pets, including a tournament-style Gargantuan and a wave of rare huge companions.",
      },
    ],
  },
  "backrooms-game-over": {
    title: "Backrooms Game Over! 🎭",
    category: "Pet Simulator 99",
    date: "June 20, 2026",
    heroImage: "https://biggames.io/game-thumbnails/ps99.webp",
    galleryImages: [
      "https://biggames.io/game-thumbnails/ps99.webp",
      "https://biggames.io/game-thumbnails/petsgo.webp",
      "https://biggames.io/game-thumbnails/psx.webp",
    ],
    kicker: "A deeper, meaner run through the backrooms.",
    intro:
      "The latest event pushes players into the deepest corners of the maze, where the game master waits and the rewards scale fast.",
    sections: [
      {
        title: "Co-op pressure",
        body:
          "Squad up, hold your lane, and reach the end of the map before the chaos overwhelms the team.",
      },
      {
        title: "Boss rewards",
        body:
          "Beat the boss and race for a prized Gargantuan, rare cosmetics, and a set of new loot drops built for replay.",
      },
    ],
  },
  "backrooms-daydream": {
    title: "Backrooms Daydream! 🎈",
    category: "Pet Simulator 99",
    date: "June 13, 2026",
    heroImage: "https://biggames.io/game-thumbnails/bp2.webp",
    galleryImages: [
      "https://biggames.io/game-thumbnails/bp2.webp",
      "https://biggames.io/game-thumbnails/ps99.webp",
      "https://biggames.io/game-thumbnails/psx.webp",
    ],
    kicker: "A brighter, stranger version of the backrooms.",
    intro:
      "Party-warped rooms, locked doors, and dreamlike loot make this event feel playful on the surface and intense underneath.",
    sections: [
      {
        title: "Boss fights",
        body:
          "Team up for a co-op boss fight that rewards clever movement, quick reactions, and a good sense of timing.",
      },
      {
        title: "Hidden routes",
        body:
          "Use keys, follow the map, and unlock the rooms that hold the best rewards before the event window closes.",
      },
    ],
  },
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug as keyof typeof posts];

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
      <section className="px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl space-y-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--muted)] transition hover:text-[color:var(--foreground)]"
          >
            <ArrowLeft size={16} /> Back to blogs
          </Link>

          <div className="overflow-hidden rounded-[2rem] bg-[color:var(--background)]">
            <img src={post.heroImage} alt={post.title} className="h-64 w-full object-cover sm:h-80" />
            <div className="space-y-5 p-8 sm:p-10 lg:p-12">
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.35em] text-[color:var(--accent)]">{post.category}</p>
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{post.title}</h1>
                <p className="text-sm text-[color:var(--muted)]">{post.date}</p>
              </div>
              <p className="max-w-3xl text-lg leading-8 text-[color:var(--foreground)]">{post.kicker}</p>
              <p className="max-w-3xl text-base leading-8 text-[color:var(--muted)]">{post.intro}</p>
            </div>
          </div>

          <div className="space-y-8 rounded-[1.75rem] bg-[color:var(--background)] p-0 sm:p-0">
            {post.sections.map((section, index) => (
              <div key={section.title} className="space-y-4">
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">{section.title}</h2>
                  <p className="text-base leading-8 text-[color:var(--muted)]">{section.body}</p>
                </div>
                {post.galleryImages && index < 2 ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    {post.galleryImages.slice(index, index + 2).map((image, imageIndex) => (
                      <img
                        key={`${section.title}-${imageIndex}`}
                        src={image}
                        alt={`${post.title} ${section.title} ${imageIndex + 1}`}
                        className="h-44 w-full rounded-[1.25rem] object-cover"
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
