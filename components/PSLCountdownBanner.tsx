"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

// ── Match schedule (UTC ISO strings; PKT = UTC+5) ──────────────────────────
const PSL_MATCHES = [
  // Group stage
  { id:  1, home: "Lahore Qalandars",   away: "Hyderabad Kingsmen",  utcISO: "2026-03-26T15:00:00Z" },
  { id:  2, home: "Quetta Gladiators",  away: "Karachi Kings",       utcISO: "2026-03-27T15:00:00Z" },
  { id:  3, home: "Peshawar Zalmi",     away: "Rawalpindi Pindiz",   utcISO: "2026-03-28T10:00:00Z" },
  { id:  4, home: "Multan Sultans",     away: "Islamabad United",    utcISO: "2026-03-28T15:00:00Z" },
  { id:  5, home: "Quetta Gladiators",  away: "Hyderabad Kingsmen",  utcISO: "2026-03-29T10:00:00Z" },
  { id:  6, home: "Lahore Qalandars",   away: "Karachi Kings",       utcISO: "2026-03-29T15:00:00Z" },
  { id:  7, home: "Islamabad United",   away: "Peshawar Zalmi",      utcISO: "2026-03-31T15:00:00Z" },
  { id:  8, home: "Multan Sultans",     away: "Hyderabad Kingsmen",  utcISO: "2026-04-01T15:00:00Z" },
  { id:  9, home: "Islamabad United",   away: "Quetta Gladiators",   utcISO: "2026-04-02T10:00:00Z" },
  { id: 10, home: "Rawalpindi Pindiz",  away: "Karachi Kings",       utcISO: "2026-04-02T15:00:00Z" },
  { id: 11, home: "Multan Sultans",     away: "Lahore Qalandars",    utcISO: "2026-04-03T15:00:00Z" },
  { id: 12, home: "Rawalpindi Pindiz",  away: "Islamabad United",    utcISO: "2026-04-04T15:00:00Z" },
  { id: 13, home: "Multan Sultans",     away: "Quetta Gladiators",   utcISO: "2026-04-05T15:00:00Z" },
  { id: 14, home: "Multan Sultans",     away: "Rawalpindi Pindiz",   utcISO: "2026-04-06T15:00:00Z" },
  { id: 15, home: "Hyderabad Kingsmen", away: "Peshawar Zalmi",      utcISO: "2026-04-08T15:00:00Z" },
  { id: 16, home: "Lahore Qalandars",   away: "Islamabad United",    utcISO: "2026-04-09T10:00:00Z" },
  { id: 17, home: "Karachi Kings",      away: "Peshawar Zalmi",      utcISO: "2026-04-09T15:00:00Z" },
  { id: 18, home: "Quetta Gladiators",  away: "Rawalpindi Pindiz",   utcISO: "2026-04-10T15:00:00Z" },
  { id: 19, home: "Peshawar Zalmi",     away: "Lahore Qalandars",    utcISO: "2026-04-11T10:00:00Z" },
  { id: 20, home: "Karachi Kings",      away: "Hyderabad Kingsmen",  utcISO: "2026-04-11T15:00:00Z" },
  { id: 21, home: "Hyderabad Kingsmen", away: "Islamabad United",    utcISO: "2026-04-12T15:00:00Z" },
  { id: 22, home: "Peshawar Zalmi",     away: "Multan Sultans",      utcISO: "2026-04-13T15:00:00Z" },
  { id: 23, home: "Peshawar Zalmi",     away: "Quetta Gladiators",   utcISO: "2026-04-15T15:00:00Z" },
  { id: 24, home: "Hyderabad Kingsmen", away: "Rawalpindi Pindiz",   utcISO: "2026-04-16T10:00:00Z" },
  { id: 25, home: "Karachi Kings",      away: "Islamabad United",    utcISO: "2026-04-16T15:00:00Z" },
  { id: 26, home: "Lahore Qalandars",   away: "Quetta Gladiators",   utcISO: "2026-04-17T15:00:00Z" },
  { id: 27, home: "Lahore Qalandars",   away: "Rawalpindi Pindiz",   utcISO: "2026-04-18T15:00:00Z" },
  { id: 28, home: "Multan Sultans",     away: "Karachi Kings",       utcISO: "2026-04-19T10:00:00Z" },
  { id: 29, home: "Quetta Gladiators",  away: "Hyderabad Kingsmen",  utcISO: "2026-04-19T15:00:00Z" },
  { id: 30, home: "Lahore Qalandars",   away: "Quetta Gladiators",   utcISO: "2026-04-21T10:00:00Z" },
  { id: 31, home: "Rawalpindi Pindiz",  away: "Multan Sultans",      utcISO: "2026-04-21T15:00:00Z" },
  { id: 32, home: "Karachi Kings",      away: "Hyderabad Kingsmen",  utcISO: "2026-04-22T10:00:00Z" },
  { id: 33, home: "Peshawar Zalmi",     away: "Multan Sultans",      utcISO: "2026-04-22T15:00:00Z" },
  { id: 34, home: "Rawalpindi Pindiz",  away: "Islamabad United",    utcISO: "2026-04-23T10:00:00Z" },
  { id: 35, home: "Lahore Qalandars",   away: "Karachi Kings",       utcISO: "2026-04-23T15:00:00Z" },
  { id: 36, home: "Islamabad United",   away: "Peshawar Zalmi",      utcISO: "2026-04-24T15:00:00Z" },
  { id: 37, home: "Quetta Gladiators",  away: "Karachi Kings",       utcISO: "2026-04-25T10:00:00Z" },
  { id: 38, home: "Lahore Qalandars",   away: "Hyderabad Kingsmen",  utcISO: "2026-04-25T15:00:00Z" },
  { id: 39, home: "Rawalpindi Pindiz",  away: "Peshawar Zalmi",      utcISO: "2026-04-26T10:00:00Z" },
  { id: 40, home: "Islamabad United",   away: "Multan Sultans",      utcISO: "2026-04-26T15:00:00Z" },
  // Playoffs
  { id: 41, home: "Qualifier",          away: "",                    utcISO: "2026-04-28T15:00:00Z" },
  { id: 42, home: "Eliminator 1",       away: "",                    utcISO: "2026-04-29T15:00:00Z" },
  { id: 43, home: "Eliminator 2",       away: "",                    utcISO: "2026-05-01T15:00:00Z" },
  { id: 44, home: "PSL 2026",           away: "Final",               utcISO: "2026-05-03T15:00:00Z" },
];

const TOURNAMENT_START_UTC = new Date("2026-03-26T15:00:00Z");
const TOURNAMENT_END_UTC   = new Date("2026-05-03T23:59:59Z");
const FINAL_UTC            = new Date("2026-05-03T15:00:00Z");
const MATCH_DURATION_MS    = 3.5 * 60 * 60 * 1000;

const DISMISS_KEY    = "psl2026_banner_dismissed_at";
const DISMISS_TTL_MS = 24 * 60 * 60 * 1000;

// ── Team short names (city stripped) ───────────────────────────────────────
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

// ── Team identity ──────────────────────────────────────────────────────────
const TEAM_META: Record<string, { color: string; abbr: string; ink: string; logo: string }> = {
  "Lahore Qalandars":   { color: "#E8001D", abbr: "LQ", ink: "#fff", logo: "/logos/lahore-qalandars.png" },
  "Karachi Kings":      { color: "#0065BD", abbr: "KK", ink: "#fff", logo: "/logos/karachi-kings.png" },
  "Islamabad United":   { color: "#C8102E", abbr: "IU", ink: "#fff", logo: "/logos/islamabad-united.png" },
  "Quetta Gladiators":  { color: "#1B5E20", abbr: "QG", ink: "#fff", logo: "/logos/quetta-gladiators.png" },
  "Peshawar Zalmi":     { color: "#F7941D", abbr: "PZ", ink: "#000", logo: "/logos/peshawar-zalmi.png" },
  "Multan Sultans":     { color: "#7B2D8B", abbr: "MS", ink: "#fff", logo: "/logos/multan-sultan.png" },
  "Hyderabad Kingsmen": { color: "#00ACC1", abbr: "HK", ink: "#fff", logo: "/logos/Hyderabad-Kingsmen.png" },
  "Rawalpindi Pindiz":  { color: "#388E3C", abbr: "RP", ink: "#fff", logo: "/logos/Rawalpindi-Pindiz-Logo.png" },
};

// ── Types ──────────────────────────────────────────────────────────────────
type Phase = "pre" | "live" | "during";

interface BannerState {
  phase: Phase;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  nextMatch?: { home: string; away: string };
  liveMatch?: { home: string; away: string };
}

// ── Helpers ────────────────────────────────────────────────────────────────
function pad(n: number) {
  return String(n).padStart(2, "0");
}

function getBannerState(now: Date): BannerState | null {
  if (now >= TOURNAMENT_END_UTC) return null;

  // Check for a currently live match first
  const live = PSL_MATCHES.find((m) => {
    const start = new Date(m.utcISO).getTime();
    const n = now.getTime();
    return n >= start && n < start + MATCH_DURATION_MS;
  });
  if (live) {
    return { phase: "live", days: 0, hours: 0, minutes: 0, seconds: 0,
             liveMatch: { home: live.home, away: live.away } };
  }

  let phase: Phase;
  let target: Date;
  let nextMatch: { home: string; away: string } | undefined;

  if (now < TOURNAMENT_START_UTC) {
    phase = "pre";
    target = TOURNAMENT_START_UTC;
  } else {
    phase = "during";
    const upcoming = PSL_MATCHES.find((m) => new Date(m.utcISO) > now);
    if (upcoming) {
      target = new Date(upcoming.utcISO);
      nextMatch = { home: upcoming.home, away: upcoming.away };
    } else {
      target = FINAL_UTC;
      nextMatch = { home: "PSL 2026", away: "Final" };
    }
  }

  const diff     = Math.max(0, target.getTime() - now.getTime());
  const totalSec = Math.floor(diff / 1000);
  const days     = Math.floor(totalSec / 86400);
  const hours    = Math.floor((totalSec % 86400) / 3600);
  const minutes  = Math.floor((totalSec % 3600) / 60);
  const seconds  = totalSec % 60;

  return { phase, days, hours, minutes, seconds, nextMatch };
}

function shouldShowBanner(): boolean {
  try {
    const raw = localStorage.getItem(DISMISS_KEY);
    if (!raw) return true;
    return Date.now() - Number(raw) > DISMISS_TTL_MS;
  } catch { return true; }
}

function dismissBanner() {
  try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch { /* noop */ }
}

// ── Sub-components ─────────────────────────────────────────────────────────
function TeamLogo({ name, size = 24 }: { name: string; size?: number }) {
  const meta = TEAM_META[name];
  if (meta?.logo) {
    return (
      <span
        className="inline-flex items-center justify-center rounded-full shrink-0 overflow-hidden"
        style={{ width: size, height: size, background: "#111" }}
        title={name}
        aria-hidden
      >
        <Image src={meta.logo} alt={name} width={size} height={size} className="object-contain" />
      </span>
    );
  }
  const fallback = meta ?? { color: "#444", abbr: "?", ink: "#fff" };
  return (
    <span
      className="inline-flex items-center justify-center rounded-full font-bold shrink-0 select-none"
      style={{
        width: size,
        height: size,
        background: fallback.color,
        color: fallback.ink,
        fontSize: size * 0.38,
      }}
      title={name}
      aria-hidden
    >
      {fallback.abbr}
    </span>
  );
}

function CountdownDisplay({
  units,
  showSeconds,
  pulseKey,
}: {
  units: { value: string; label: string }[];
  showSeconds: boolean;
  pulseKey: number;
}) {
  const displayed = showSeconds ? units : units.slice(0, 3);
  return (
    <div className="flex items-center gap-1 font-mono font-bold tabular-nums">
      {displayed.map((u, i) => (
        <span key={u.label} className="flex items-baseline gap-0.5">
          <span
            key={`${pulseKey}-${u.label}`}
            className="text-sm sm:text-base text-white animate-digit-pulse"
          >
            {u.value}
          </span>
          <span className="text-[10px] text-gray-400 leading-none">{u.label}</span>
          {i < displayed.length - 1 && (
            <span className="text-psl-green mx-0.5 leading-none">:</span>
          )}
        </span>
      ))}
    </div>
  );
}

function CTAButton({ phase, isLive }: { phase: Phase; isLive?: boolean }) {
  const href = phase === "pre" ? "/subscribe" : isLive ? "/live" : "/subscribe";
  const label = phase === "pre" ? "Subscribe" : isLive ? "Watch Now" : "Notify Me";
  return (
    <a
      href={href}
      className="shrink-0 rounded-full bg-psl-green text-black text-xs sm:text-sm font-bold px-3 py-1 sm:px-4 sm:py-1.5 hover:brightness-110 transition-[filter] active:scale-95"
    >
      {label}
    </a>
  );
}

// ── Live center content ────────────────────────────────────────────────────
function LiveContent({ match }: { match: { home: string; away: string } }) {
  return (
    <div className="flex items-center gap-2 sm:gap-3 min-w-0">
      <span className="flex items-center gap-1.5 shrink-0">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        <span className="text-xs font-bold text-red-400 uppercase tracking-wide">Live</span>
      </span>
      <span className="text-gray-600 text-xs hidden sm:inline">·</span>
      <TeamLogo name={match.home} size={32} />
      <span className="text-xs font-medium text-white truncate max-w-[100px]">
        <span className="sm:hidden">{TEAM_SHORT[match.home] ?? match.home}</span>
        <span className="hidden sm:inline">{match.home}</span>
      </span>
      <span className="text-gray-500 text-xs font-bold">vs</span>
      <TeamLogo name={match.away} size={32} />
      <span className="text-xs font-medium text-white truncate max-w-[100px]">
        <span className="sm:hidden">{TEAM_SHORT[match.away] ?? match.away}</span>
        <span className="hidden sm:inline">{match.away}</span>
      </span>
      <a
        href="/live"
        className="shrink-0 rounded-full bg-red-600 text-white text-xs sm:text-sm font-bold px-3 py-1 sm:px-4 sm:py-1.5 hover:bg-red-500 transition-colors active:scale-95"
      >
        Watch Now
      </a>
    </div>
  );
}

// ── Pre-phase center content ───────────────────────────────────────────────
function PreContent({
  units,
  pulseKey,
  phase,
}: {
  units: { value: string; label: string }[];
  pulseKey: number;
  phase: Phase;
}) {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <span className="text-base sm:text-lg shrink-0" aria-hidden>🏏</span>
      <span className="text-xs sm:text-sm text-gray-300 whitespace-nowrap">
        PSL 2026 starts in
      </span>
      <CountdownDisplay units={units} showSeconds={false} pulseKey={pulseKey} />
      <CTAButton phase={phase} />
    </div>
  );
}

// ── During-phase center content ────────────────────────────────────────────
function DuringContent({
  match,
  units,
  pulseKey,
  phase,
}: {
  match: { home: string; away: string };
  units: { value: string; label: string }[];
  pulseKey: number;
  phase: Phase;
}) {
  return (
    <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
      {/* Home team */}
      <TeamLogo name={match.home} size={32} />
      <span className="text-xs font-medium text-white truncate max-w-[120px]">
        <span className="sm:hidden">{TEAM_SHORT[match.home] ?? match.home}</span>
        <span className="hidden sm:inline">{match.home}</span>
      </span>

      <span className="text-gray-500 text-xs font-bold">vs</span>

      {/* Away team */}
      <TeamLogo name={match.away} size={32} />
      <span className="text-xs font-medium text-white truncate max-w-[120px]">
        <span className="sm:hidden">{TEAM_SHORT[match.away] ?? match.away}</span>
        <span className="hidden sm:inline">{match.away}</span>
      </span>

      {/* Separator */}
      <span className="text-gray-600 text-xs hidden sm:inline mx-0.5">·</span>
      <span className="text-gray-400 text-xs whitespace-nowrap">in</span>

      <CountdownDisplay units={units} showSeconds={true} pulseKey={pulseKey} />
      <CTAButton phase={phase} isLive={units.every(u => u.value === "00")} />
    </div>
  );
}

// ── Main Banner ────────────────────────────────────────────────────────────
export default function PSLCountdownBanner() {
  const [visible, setVisible]   = useState(false);
  const [state, setState]       = useState<BannerState | null>(null);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    if (!shouldShowBanner()) return;

    const tick = () => {
      const next = getBannerState(new Date());
      setState((prev) => {
        if (prev?.seconds !== next?.seconds) setPulseKey((k) => k + 1);
        return next;
      });
    };

    tick();
    setVisible(true);
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (!visible || !state) return null;

  const units = [
    { value: pad(state.days),    label: "d" },
    { value: pad(state.hours),   label: "h" },
    { value: pad(state.minutes), label: "m" },
    { value: pad(state.seconds), label: "s" },
  ];

  return (
    <div
      role="banner"
      aria-label="PSL 2026 countdown"
      className="fixed top-0 inset-x-0 z-50 animate-slide-down"
    >
      <div className="relative bg-dark-header border-b border-white/10 h-12 sm:h-14 flex items-center justify-center px-10">

        {/* Centered content */}
        {state.phase === "live" && state.liveMatch ? (
          <LiveContent match={state.liveMatch} />
        ) : state.phase === "pre" ? (
          <PreContent units={units} pulseKey={pulseKey} phase={state.phase} />
        ) : state.nextMatch ? (
          <DuringContent
            match={state.nextMatch}
            units={units}
            pulseKey={pulseKey}
            phase={state.phase}
          />
        ) : null}

        {/* Dismiss — absolutely placed so it doesn't shift center */}
        <button
          aria-label="Dismiss banner"
          onClick={() => { dismissBanner(); setVisible(false); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-1"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
