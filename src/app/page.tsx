"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Script from "next/script";
import { useEffect, useRef } from "react";

const latestNews = [
  {
    category: "Roster",
    headline: "New England leans into a faster, meaner defensive front",
    date: "May 30, 2026",
    href: "/news/defensive-front",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Gillette_Stadium02.jpg/1280px-Gillette_Stadium02.jpg",
  },
  {
    category: "Analysis",
    headline: "What the Patriots' new offensive tempo says about the plan",
    date: "May 29, 2026",
    href: "/news/offensive-tempo",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Tom_Brady_Gillette_Stadium_2011.jpg/1280px-Tom_Brady_Gillette_Stadium_2011.jpg",
  },
  {
    category: "Rumors",
    headline: "League buzz: New England monitoring veteran wideout market",
    date: "May 28, 2026",
    href: "/news/veteran-wideout-market",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Patriots_Hall_of_Fame_in_Foxborough%2C_Massachusetts_%28flickr_6730211623%29_2010.jpg/1280px-Patriots_Hall_of_Fame_in_Foxborough%2C_Massachusetts_%28flickr_6730211623%29_2010.jpg",
  },
];

const trending = [
  "Five camp battles that could reshape the depth chart",
  "Inside the Patriots' renewed emphasis on special teams",
  "How New England can protect its young quarterback better",
  "The film-room detail that keeps showing up on defense",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const { scrollY } = useScroll();
  const heroShift = useTransform(scrollY, [0, 700], [0, 90]);

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur-xl">
        <div className="site-shell flex h-20 items-center justify-between">
          <a href="#hero" className="flex items-center gap-3">
            <PatriotsNowMark />
            <span className="hidden text-sm font-black uppercase tracking-[0.32em] sm:inline">
              Patriots Now
            </span>
          </a>

          <div className="hidden items-center gap-8 text-xs font-bold uppercase tracking-[0.22em] text-white/70 md:flex">
            <a className="transition hover:text-white" href="#latest">Latest</a>
            <a className="transition hover:text-white" href="#trending">Trending</a>
            <a className="transition hover:text-white" href="#x-feed">X Feed</a>
            <a className="transition hover:text-white" href="#newsletter">Join</a>
          </div>
        </div>
      </nav>

      <section id="hero" className="hero-bg relative flex min-h-screen items-center pt-20">
        <motion.div
          aria-hidden="true"
          style={{ y: heroShift }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_36%,rgba(198,12,48,0.2),transparent_34%),linear-gradient(180deg,transparent,rgba(0,0,0,0.94))]"
        />
        <div className="site-shell relative z-10 grid min-h-[calc(100vh-80px)] items-center py-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <div className="mb-7 inline-flex items-center gap-3 border border-white/15 bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-white/80">
              <span className="h-2 w-2 bg-[#C60C30]" />
              Independent Patriots coverage
            </div>
            <h1 className="text-5xl font-black uppercase leading-[0.93] tracking-tight text-white sm:text-6xl lg:text-8xl">
              Patriots News. No Clickbait. All Football.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              Breaking news, roster updates, trade rumors, analysis, and everything New England Patriots.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#latest"
                className="bg-[#C60C30] px-7 py-4 text-center text-sm font-black uppercase tracking-[0.22em] text-white transition hover:scale-[1.03] hover:bg-red-700"
              >
                Latest News
              </a>
              <a
                href="https://x.com/ThePatriotsNow"
                target="_blank"
                rel="noreferrer"
                className="border border-white/20 bg-white/5 px-7 py-4 text-center text-sm font-black uppercase tracking-[0.22em] text-white transition hover:scale-[1.03] hover:border-[#C60C30]"
              >
                Follow on X
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="latest" className="site-shell py-24">
        <SectionHeader kicker="Latest News" title="Fresh From Foxborough" />
        <div className="grid gap-6 md:grid-cols-3">
          {latestNews.map((story, index) => (
            <motion.a
              key={story.headline}
              href={story.href}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={fadeUp}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="story-card group block overflow-hidden border border-white/10 transition duration-300 hover:-translate-y-2 hover:scale-[1.015] hover:border-[#C60C30]/70"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={story.image}
                  alt={story.headline}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              </div>
              <div className="p-6">
                <span className="text-xs font-black uppercase tracking-[0.24em] text-[#C60C30]">
                  {story.category}
                </span>
                <h3 className="mt-4 text-2xl font-black leading-tight">{story.headline}</h3>
                <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-white/45">
                  {story.date} / Read Story
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      <section id="trending" className="border-y border-white/10 bg-[#002244]/35 py-20">
        <div className="site-shell">
          <SectionHeader kicker="Trending Stories" title="What Pats Fans Are Reading" />
          <div className="grid gap-4 lg:grid-cols-4">
            {trending.map((item, index) => (
              <motion.a
                key={item}
                href="#latest"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="border border-white/10 bg-black/40 p-6 transition hover:scale-[1.03] hover:border-[#C60C30] hover:bg-black/70"
              >
                <span className="text-sm font-black text-[#C60C30]">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-black leading-snug">{item}</h3>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section id="x-feed" className="site-shell py-24">
        <SectionHeader kicker="Live From X" title="Newest Patriots Now Posts" />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.45 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="border border-white/10 bg-white/[0.03] p-7"
          >
            <PatriotsNowMark large />
            <p className="mt-8 text-xs font-black uppercase tracking-[0.28em] text-[#C60C30]">
              @ThePatriotsNow
            </p>
            <h3 className="mt-4 text-3xl font-black uppercase leading-none">
              Every post becomes part of the homepage.
            </h3>
            <p className="mt-5 leading-7 text-white/65">
              This feed uses X&apos;s official timeline embed, so your newest Patriots Now posts can update automatically without rebuilding the site.
            </p>
            <a
              href="https://x.com/ThePatriotsNow"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex bg-[#C60C30] px-6 py-4 text-xs font-black uppercase tracking-[0.22em] transition hover:scale-[1.03] hover:bg-red-700"
            >
              Open X Profile
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={fadeUp}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="x-feed-panel min-h-[650px] overflow-hidden border border-white/10 bg-white p-2"
          >
            <XTimeline />
          </motion.div>
        </div>
      </section>

      <section id="newsletter" className="bg-white text-black">
        <div className="site-shell grid gap-10 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-[#C60C30]">
              Newsletter Signup
            </p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none sm:text-6xl">
              Start every morning in Patriots mode.
            </h2>
          </div>
          <form className="flex flex-col gap-3 sm:flex-row">
            <input
              aria-label="Email address"
              type="email"
              placeholder="you@example.com"
              className="min-h-14 flex-1 border border-black/15 px-5 text-base outline-none focus:border-[#C60C30]"
            />
            <button className="min-h-14 bg-black px-7 text-sm font-black uppercase tracking-[0.22em] text-white transition hover:bg-[#C60C30]">
              Sign Up
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black py-10">
        <div className="site-shell flex flex-col gap-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <PatriotsNowMark />
            <span className="font-black uppercase tracking-[0.24em] text-white">
              Patriots Now
            </span>
          </div>
          <p>Independent New England football coverage. Not affiliated with the NFL or New England Patriots.</p>
          <p className="stadium-credit">Hero photo: Wikimedia Commons / 4300streetcar</p>
        </div>
      </footer>
    </main>
  );
}

function XTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);

  const loadTimeline = () => {
    const twitterWindow = window as Window &
      typeof globalThis & {
        twttr?: { widgets?: { load: (element?: HTMLElement | null) => void } };
      };

    twitterWindow.twttr?.widgets?.load(timelineRef.current);
  };

  useEffect(() => {
    loadTimeline();
    const retry = window.setTimeout(loadTimeline, 1200);

    return () => window.clearTimeout(retry);
  }, []);

  return (
    <div ref={timelineRef} className="relative min-h-[650px]">
      <Script
        src="https://platform.twitter.com/widgets.js"
        strategy="afterInteractive"
        onLoad={loadTimeline}
      />
      <a
        className="twitter-timeline"
        data-theme="dark"
        data-chrome="noheader nofooter noborders transparent"
        data-tweet-limit="8"
        data-height="650"
        href="https://twitter.com/ThePatriotsNow?ref_src=twsrc%5Etfw"
      >
        Latest posts from Patriots Now
      </a>
      <div className="pointer-events-none absolute inset-0 -z-10 grid place-items-center p-8 text-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#C60C30]">
            Loading X feed
          </p>
          <p className="mt-4 text-sm leading-6 text-white/55">
            If X blocks embedded timelines in this browser, use the profile button to open the live feed.
          </p>
        </div>
      </div>
    </div>
  );
}

function PatriotsNowMark({ large = false }: { large?: boolean }) {
  return (
    <div
      aria-label="Patriots Now"
      className={`inline-flex items-center gap-3 ${large ? "gap-4" : ""}`}
    >
      <div
        className={`grid place-items-center rounded-full border-2 border-white bg-black text-white ${
          large ? "h-20 w-20" : "h-11 w-11"
        }`}
      >
        <span className={`${large ? "text-4xl" : "text-2xl"} font-black leading-none`}>
          P
        </span>
      </div>
      {large && (
        <div>
          <p className="text-2xl font-black uppercase tracking-[0.18em] text-white">
            Patriots
          </p>
          <p className="text-xl font-black uppercase tracking-[0.32em] text-white/75">
            Now
          </p>
        </div>
      )}
    </div>
  );
}

function SectionHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.45 }}
      variants={fadeUp}
      transition={{ duration: 0.5 }}
      className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <p className="text-xs font-black uppercase tracking-[0.28em] text-[#C60C30]">
          {kicker}
        </p>
        <h2 className="mt-4 text-4xl font-black uppercase leading-none sm:text-5xl">
          {title}
        </h2>
      </div>
      <div className="h-1 w-24 bg-[#002244]" />
    </motion.div>
  );
}
