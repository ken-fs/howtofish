import type { Metadata } from "next";
import { buildMeta } from "@/lib/meta";
import { Heading, SonarPanel, VerifiedStamp } from "@/components/ui";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";
import { LAST_CHECKED } from "@/data/game";

export const metadata: Metadata = buildMeta({
  title: "How to Fish Steam FAQ: Price ($7.99), Length, Console & Co-op",
  description:
    "Fast answers about How to Fish on Steam: $7.99 price, ~1 hr speedrun vs normal length, no console version yet, co-op (1-4), and why it isn't Roblox Fisch.",
  path: "/faq/",
});

/** Q&A drives both the visible list and the FAQPage schema - one source. */
const FAQS: { q: string; a: string }[] = [
  {
    q: "Where can I play How to Fish?",
    a: "PC only, on Steam - $7.99, Windows 10+ (64-bit). A console port is announced but has no date yet; the platforms page has the details.",
  },
  {
    q: "How do I play How to Fish on Steam?",
    a: "Buy it on the Steam store (app 4001890) for $7.99, install it, and press Play. It's Windows only, and there's no free version. In game, you cast your rod, reel the creature in, kill it and sell it. The beginner guide on this site covers the first hour.",
  },
  {
    q: "How much does How to Fish cost?",
    a: "It is $7.99 regularly on Steam (and occasionally discounted during sales, such as the December 2026 38% off promotion). There is no free version and no demo currently listed.",
  },
  {
    q: "Is How to Fish multiplayer / co-op?",
    a: "Yes. You can play solo or with up to three friends online.",
  },
  {
    q: "Is this the Roblox game or the fishing game 'Fisch'?",
    a: "No. This is a standalone $7.99 Steam game by Dazed Games. It is not the Roblox experience 'Fisch', not a real-life fishing tutorial, and despite the name it plays more like a physics shooter - you catch, kill, and sell creatures for money.",
  },
  {
    q: "How long is How to Fish to beat?",
    a: "It's a short game, but the developer hasn't published an official length, so we won't guess an hour count. A full run can be done in under 1 hour: that's the 'Bean' achievement (fresh save on Easy), and only about 2.6% of players have it. Only about 41% of players have the 'finish the game' achievement, so most people take longer.",
  },
  {
    q: "Is How to Fish worth it?",
    a: "Reception is strong - Overwhelmingly Positive with 95% of 57,000+ reviews, and a 2026 Steam Awards finalist in 'Better With Friends'. It's a cheap, chaotic co-op comedy game that blew up through streamers. If you like short physics-based games to play with friends, $7.99 (or less on sale) is an easy yes.",
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article className="space-y-8">
      <Breadcrumbs label="FAQ" path="/faq/" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="space-y-3">
        <Heading as="h1" color="lure" className="text-3xl sm:text-4xl">
          How to Fish - FAQ
        </Heading>
        <p className="text-fg">
          The questions people ask before and right after buying {SITE.game}. Short
          answers, no padding.
        </p>
        <VerifiedStamp date={LAST_CHECKED} />
      </header>

      <div className="space-y-4">
        {FAQS.map((f) => (
          <SonarPanel key={f.q} className="space-y-2">
            <h2 className="display text-lg glow-sonar">{f.q}</h2>
            <p className="text-fg">{f.a}</p>
            {f.q === "Is How to Fish multiplayer / co-op?" && (
              <a href="/multiplayer/#split-screen">Check if you can share one PC and how to invite friends.</a>
            )}
          </SonarPanel>
        ))}
      </div>
          <p className="text-sm text-dim">More help: <a href="/beginner-guide/">beginner guide</a>, <a href="/console/">platforms</a> and <a href="/fixes/">fixes &amp; errors</a>.</p>
</article>
  );
}
