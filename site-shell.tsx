import { PageHero, SectionHeading } from "@/components/page-shell";

export default function ContactPage() {
  return (
    <div className="bg-[color:var(--background)] text-[color:var(--foreground)]">
      <PageHero
        eyebrow="Contact"
        title="A direct contact page for press, partners, and community questions."
        description="This version keeps the message straightforward and close to the rest of the site’s new tone."
      />
      <section className="px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl space-y-8">
          <SectionHeading
            eyebrow="Reach out"
            title="Use the studio contact page for general inquiries and follow-up."
            description="The layout remains simple so key information is easy to find without any unnecessary visual weight."
          />
          <div className="rounded-[1.25rem] border border-[color:var(--border)] bg-[color:var(--card)] p-6 text-sm leading-8 text-[color:var(--muted)]">
            For general questions, partnerships, or community-related inquiries, please use the studio’s public contact channels and follow the latest updates through the community links.
          </div>
        </div>
      </section>
    </div>
  );
}
