"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const TEAM_SHORT: Record<string, string> = {
  "Lahore Qalandars":   "Qalandars",
  "Karachi Kings":      "Kings",
  "Islamabad United":   "United",
  "Quetta Gladiators":  "Gladiators",
  "Peshawar Zalmi":     "Zalmi",
  "Multan Sultans":     "Sultans",
  "Hyderabad Kingsmen": "Kingsmen",
  "Rawalpindi Pindiz":  "Pindiz",
};

const TEAM_LOGOS: Record<string, string> = {
  "Lahore Qalandars":   "/logos/lahore-qalandars.png",
  "Karachi Kings":      "/logos/karachi-kings.png",
  "Islamabad United":   "/logos/islamabad-united.png",
  "Quetta Gladiators":  "/logos/quetta-gladiators.png",
  "Peshawar Zalmi":     "/logos/peshawar-zalmi.png",
  "Multan Sultans":     "/logos/multan-sultan.png",
  "Hyderabad Kingsmen": "/logos/Hyderabad-Kingsmen.png",
  "Rawalpindi Pindiz":  "/logos/Rawalpindi-Pindiz-Logo.png",
};

const MATCH_DURATION_MS = 3.5 * 60 * 60 * 1000;

const ALL_MATCHES = [
  { id:  1, home: "Lahore Qalandars",   away: "Hyderabad Kingsmen",  date: "Mar 26", time: "8:00 PM PKT", utcISO: "2026-03-26T15:00:00Z" },
  { id:  2, home: "Quetta Gladiators",  away: "Karachi Kings",       date: "Mar 27", time: "8:00 PM PKT", utcISO: "2026-03-27T15:00:00Z" },
  { id:  3, home: "Peshawar Zalmi",     away: "Rawalpindi Pindiz",   date: "Mar 28", time: "3:00 PM PKT", utcISO: "2026-03-28T10:00:00Z" },
  { id:  4, home: "Multan Sultans",     away: "Islamabad United",    date: "Mar 28", time: "8:00 PM PKT", utcISO: "2026-03-28T15:00:00Z" },
  { id:  5, home: "Quetta Gladiators",  away: "Hyderabad Kingsmen",  date: "Mar 29", time: "3:00 PM PKT", utcISO: "2026-03-29T10:00:00Z" },
  { id:  6, home: "Lahore Qalandars",   away: "Karachi Kings",       date: "Mar 29", time: "8:00 PM PKT", utcISO: "2026-03-29T15:00:00Z" },
  { id:  7, home: "Islamabad United",   away: "Peshawar Zalmi",      date: "Mar 31", time: "8:00 PM PKT", utcISO: "2026-03-31T15:00:00Z" },
  { id:  8, home: "Multan Sultans",     away: "Hyderabad Kingsmen",  date: "Apr 1",  time: "8:00 PM PKT", utcISO: "2026-04-01T15:00:00Z" },
  { id:  9, home: "Islamabad United",   away: "Quetta Gladiators",   date: "Apr 2",  time: "3:00 PM PKT", utcISO: "2026-04-02T10:00:00Z" },
  { id: 10, home: "Rawalpindi Pindiz",  away: "Karachi Kings",       date: "Apr 2",  time: "8:00 PM PKT", utcISO: "2026-04-02T15:00:00Z" },
  { id: 11, home: "Multan Sultans",     away: "Lahore Qalandars",    date: "Apr 3",  time: "8:00 PM PKT", utcISO: "2026-04-03T15:00:00Z" },
  { id: 12, home: "Rawalpindi Pindiz",  away: "Islamabad United",    date: "Apr 4",  time: "8:00 PM PKT", utcISO: "2026-04-04T15:00:00Z" },
  { id: 13, home: "Multan Sultans",     away: "Quetta Gladiators",   date: "Apr 5",  time: "8:00 PM PKT", utcISO: "2026-04-05T15:00:00Z" },
  { id: 14, home: "Multan Sultans",     away: "Rawalpindi Pindiz",   date: "Apr 6",  time: "8:00 PM PKT", utcISO: "2026-04-06T15:00:00Z" },
  { id: 15, home: "Hyderabad Kingsmen", away: "Peshawar Zalmi",      date: "Apr 8",  time: "8:00 PM PKT", utcISO: "2026-04-08T15:00:00Z" },
  { id: 16, home: "Lahore Qalandars",   away: "Islamabad United",    date: "Apr 9",  time: "3:00 PM PKT", utcISO: "2026-04-09T10:00:00Z" },
  { id: 17, home: "Karachi Kings",      away: "Peshawar Zalmi",      date: "Apr 9",  time: "8:00 PM PKT", utcISO: "2026-04-09T15:00:00Z" },
  { id: 18, home: "Quetta Gladiators",  away: "Rawalpindi Pindiz",   date: "Apr 10", time: "8:00 PM PKT", utcISO: "2026-04-10T15:00:00Z" },
  { id: 19, home: "Peshawar Zalmi",     away: "Lahore Qalandars",    date: "Apr 11", time: "3:00 PM PKT", utcISO: "2026-04-11T10:00:00Z" },
  { id: 20, home: "Karachi Kings",      away: "Hyderabad Kingsmen",  date: "Apr 11", time: "8:00 PM PKT", utcISO: "2026-04-11T15:00:00Z" },
  { id: 21, home: "Hyderabad Kingsmen", away: "Islamabad United",    date: "Apr 12", time: "8:00 PM PKT", utcISO: "2026-04-12T15:00:00Z" },
  { id: 22, home: "Peshawar Zalmi",     away: "Multan Sultans",      date: "Apr 13", time: "8:00 PM PKT", utcISO: "2026-04-13T15:00:00Z" },
  { id: 23, home: "Peshawar Zalmi",     away: "Quetta Gladiators",   date: "Apr 15", time: "8:00 PM PKT", utcISO: "2026-04-15T15:00:00Z" },
  { id: 24, home: "Hyderabad Kingsmen", away: "Rawalpindi Pindiz",   date: "Apr 16", time: "3:00 PM PKT", utcISO: "2026-04-16T10:00:00Z" },
  { id: 25, home: "Karachi Kings",      away: "Islamabad United",    date: "Apr 16", time: "8:00 PM PKT", utcISO: "2026-04-16T15:00:00Z" },
  { id: 26, home: "Lahore Qalandars",   away: "Quetta Gladiators",   date: "Apr 17", time: "8:00 PM PKT", utcISO: "2026-04-17T15:00:00Z" },
  { id: 27, home: "Lahore Qalandars",   away: "Rawalpindi Pindiz",   date: "Apr 18", time: "8:00 PM PKT", utcISO: "2026-04-18T15:00:00Z" },
  { id: 28, home: "Multan Sultans",     away: "Karachi Kings",       date: "Apr 19", time: "3:00 PM PKT", utcISO: "2026-04-19T10:00:00Z" },
  { id: 29, home: "Quetta Gladiators",  away: "Hyderabad Kingsmen",  date: "Apr 19", time: "8:00 PM PKT", utcISO: "2026-04-19T15:00:00Z" },
  { id: 30, home: "Lahore Qalandars",   away: "Quetta Gladiators",   date: "Apr 21", time: "3:00 PM PKT", utcISO: "2026-04-21T10:00:00Z" },
  { id: 31, home: "Rawalpindi Pindiz",  away: "Multan Sultans",      date: "Apr 21", time: "8:00 PM PKT", utcISO: "2026-04-21T15:00:00Z" },
  { id: 32, home: "Karachi Kings",      away: "Hyderabad Kingsmen",  date: "Apr 22", time: "3:00 PM PKT", utcISO: "2026-04-22T10:00:00Z" },
  { id: 33, home: "Peshawar Zalmi",     away: "Multan Sultans",      date: "Apr 22", time: "8:00 PM PKT", utcISO: "2026-04-22T15:00:00Z" },
  { id: 34, home: "Rawalpindi Pindiz",  away: "Islamabad United",    date: "Apr 23", time: "3:00 PM PKT", utcISO: "2026-04-23T10:00:00Z" },
  { id: 35, home: "Lahore Qalandars",   away: "Karachi Kings",       date: "Apr 23", time: "8:00 PM PKT", utcISO: "2026-04-23T15:00:00Z" },
  { id: 36, home: "Islamabad United",   away: "Peshawar Zalmi",      date: "Apr 24", time: "8:00 PM PKT", utcISO: "2026-04-24T15:00:00Z" },
  { id: 37, home: "Quetta Gladiators",  away: "Karachi Kings",       date: "Apr 25", time: "3:00 PM PKT", utcISO: "2026-04-25T10:00:00Z" },
  { id: 38, home: "Lahore Qalandars",   away: "Hyderabad Kingsmen",  date: "Apr 25", time: "8:00 PM PKT", utcISO: "2026-04-25T15:00:00Z" },
  { id: 39, home: "Rawalpindi Pindiz",  away: "Peshawar Zalmi",      date: "Apr 26", time: "3:00 PM PKT", utcISO: "2026-04-26T10:00:00Z" },
  { id: 40, home: "Islamabad United",   away: "Multan Sultans",      date: "Apr 26", time: "8:00 PM PKT", utcISO: "2026-04-26T15:00:00Z" },
];

function getStatus(utcISO: string, now: number): "live" | "upcoming" | "past" {
  const start = new Date(utcISO).getTime();
  if (now >= start && now < start + MATCH_DURATION_MS) return "live";
  if (now >= start + MATCH_DURATION_MS) return "past";
  return "upcoming";
}

export default function HomePage() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  const visibleMatches = now === null
    ? ALL_MATCHES
    : ALL_MATCHES.filter((m) => getStatus(m.utcISO, now) !== "past");

  return (
    <main className="pt-12 sm:pt-14 min-h-screen bg-dark-default">

      {/* Nav */}
      <nav className="bg-dark-header border-b border-white/10 px-4 sm:px-6 h-14 flex items-center gap-4 sm:gap-6">
        <Image src="/logos/Asset 5-8 (1).png" alt="myco.io" width={80} height={32} className="object-contain shrink-0" />
        <div className="hidden sm:flex gap-4 text-sm text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">Live</a>
          <a href="#" className="hover:text-white transition-colors">Schedule</a>
          <a href="#" className="hover:text-white transition-colors">Teams</a>
        </div>
        <div className="ml-auto">
          <a
            href="/subscribe"
            className="text-sm font-semibold text-psl-green hover:brightness-110 transition-[filter]"
          >
            Subscribe
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-4 sm:px-6 py-10 sm:py-16 text-center">
        <p className="text-psl-green text-xs font-semibold tracking-widest uppercase mb-3">
          Pakistan Super League 2026
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
          Stream Every Match.<br className="hidden sm:block" /> Live. In HD.
        </h1>
        <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto mb-8">
          Don&apos;t miss a single ball of PSL 2026. Subscribe to myco.io and watch
          all matches live from anywhere.
        </p>
        <a
          href="/subscribe"
          className="inline-block bg-psl-green text-black font-bold px-8 py-3 rounded-full text-sm sm:text-base hover:brightness-110 transition-[filter] active:scale-95"
        >
          Start Watching — Free Trial
        </a>
      </section>

      {/* Match list */}
      <section className="px-4 sm:px-6 pb-16 max-w-2xl mx-auto">
        <h2 className="text-base font-semibold text-gray-300 mb-4 uppercase tracking-wide">
          Upcoming Matches
        </h2>
        <div className="flex flex-col gap-3">
          {visibleMatches.map((m) => {
            const status = now !== null ? getStatus(m.utcISO, now) : "upcoming";
            const isLive = status === "live";
            return (
              <div
                key={m.id}
                className={`rounded-xl p-3 sm:p-4 flex items-center justify-between gap-3 ${
                  isLive
                    ? "bg-dark-card ring-1 ring-red-500/40"
                    : "bg-dark-card"
                }`}
              >
                {/* Match info */}
                <div className="flex flex-col gap-1.5 min-w-0">
                  {/* Teams row */}
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    {TEAM_LOGOS[m.home] && (
                      <Image src={TEAM_LOGOS[m.home]} alt={m.home} width={32} height={32} className="object-contain shrink-0 w-8 h-8 sm:w-10 sm:h-10" />
                    )}
                    <span className="font-semibold text-xs sm:text-sm">
                      <span className="sm:hidden">{TEAM_SHORT[m.home] ?? m.home}</span>
                      <span className="hidden sm:inline">{m.home}</span>
                    </span>
                    <span className="text-gray-500 text-xs font-normal shrink-0">vs</span>
                    {TEAM_LOGOS[m.away] && (
                      <Image src={TEAM_LOGOS[m.away]} alt={m.away} width={32} height={32} className="object-contain shrink-0 w-8 h-8 sm:w-10 sm:h-10" />
                    )}
                    <span className="font-semibold text-xs sm:text-sm">
                      <span className="sm:hidden">{TEAM_SHORT[m.away] ?? m.away}</span>
                      <span className="hidden sm:inline">{m.away}</span>
                    </span>
                  </div>
                  {/* Meta row */}
                  <p className="text-xs text-gray-400">
                    Match {m.id} · {m.date} · {m.time}
                  </p>
                </div>

                {/* Action */}
                {isLive ? (
                  <a
                    href="/live"
                    className="shrink-0 flex items-center gap-1.5 text-xs font-bold text-white bg-red-600 rounded-full px-3 py-1 hover:bg-red-500 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    Watch Now
                  </a>
                ) : (
                  <a
                    href="/subscribe"
                    className="shrink-0 text-xs font-bold text-psl-green border border-psl-green/40 rounded-full px-3 py-1 hover:bg-psl-green/10 transition-colors"
                  >
                    Notify Me
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
