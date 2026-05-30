import Link from "next/link";
import { notFound } from "next/navigation";

const articles = {
  "defensive-front": {
    category: "Roster",
    date: "May 30, 2026",
    title: "New England leans into a faster, meaner defensive front",
    body: [
      "The Patriots Now roster board starts up front. New England has been building toward a defense that can win earlier in the down, squeeze rushing lanes, and force quarterbacks to play from muddy pockets.",
      "The biggest question is whether the rotation can stay fresh enough to keep that pressure profile alive into the fourth quarter. If it can, the defense has the ingredients to become the identity of the team again.",
      "Expect camp reps to tell the real story: alignment flexibility, early-down discipline, and who earns the high-leverage snaps when the game gets tight.",
    ],
  },
  "offensive-tempo": {
    category: "Analysis",
    date: "May 29, 2026",
    title: "What the Patriots' new offensive tempo says about the plan",
    body: [
      "Tempo is not just about snapping the ball quickly. For New England, it can be a way to simplify pictures for the quarterback, keep defenses from substituting, and create cleaner answers before the snap.",
      "The most encouraging sign would be a menu of easy completions that keeps the offense on schedule. That is how a young quarterback gets rhythm without needing every play to become a rescue mission.",
      "If the Patriots pair tempo with a real run threat and better protection rules, the offense can start to look far more modern without losing its physical edge.",
    ],
  },
  "veteran-wideout-market": {
    category: "Rumors",
    date: "May 28, 2026",
    title: "League buzz: New England monitoring veteran wideout market",
    body: [
      "The Patriots do not need to chase every name, but the veteran receiver market is worth watching. A reliable route-runner who can win on third down would change the shape of the passing game immediately.",
      "The fit matters more than the headline. New England needs separation, timing, and trust, not just another splashy name on a depth chart.",
      "If a value opportunity opens before camp, this is the kind of move that could help the offense grow faster around its young core.",
    ],
  },
};

type ArticleSlug = keyof typeof articles;

export default async function NewsArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles[slug as ArticleSlug];

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <article className="mx-auto w-[min(840px,calc(100%-32px))] py-16 sm:py-24">
        <Link
          href="/#latest"
          className="text-xs font-black uppercase tracking-[0.24em] text-[#C60C30] transition hover:text-white"
        >
          Back to Latest News
        </Link>
        <p className="mt-12 text-xs font-black uppercase tracking-[0.28em] text-white/45">
          {article.category} / {article.date}
        </p>
        <h1 className="mt-5 text-4xl font-black uppercase leading-none sm:text-6xl">
          {article.title}
        </h1>
        <div className="mt-10 space-y-7 border-t border-white/10 pt-10 text-lg leading-8 text-white/72">
          {article.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}
