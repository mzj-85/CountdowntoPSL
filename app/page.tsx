import Image from "next/image";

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

export default function HomePage() {
  const fakeMatches = [
    { home: "Lahore Qalandars",   away: "Hyderabad Kingsmen",  time: "8:00 PM PKT", date: "Mar 26" },
    { home: "Quetta Gladiators",  away: "Karachi Kings",       time: "8:00 PM PKT", date: "Mar 27" },
    { home: "Peshawar Zalmi",     away: "Rawalpindi Pindiz",   time: "3:00 PM PKT", date: "Mar 28" },
    { home: "Multan Sultans",     away: "Islamabad United",    time: "8:00 PM PKT", date: "Mar 28" },
  ];

  return (
    <main className="pt-12 sm:pt-14 min-h-screen bg-dark-default">
      {/* Fake nav */}
      <nav className="bg-dark-header border-b border-white/10 px-4 sm:px-6 h-14 flex items-center gap-6">
        <Image src="/logos/Asset 5-8 (1).png" alt="myco.io" width={80} height={32} className="object-contain" />
        <div className="flex gap-4 text-sm text-gray-400">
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

      {/* Upcoming matches */}
      <section className="px-4 sm:px-6 pb-16 max-w-2xl mx-auto">
        <h2 className="text-base font-semibold text-gray-300 mb-4 uppercase tracking-wide">
          Upcoming Matches
        </h2>
        <div className="flex flex-col gap-3">
          {fakeMatches.map((m, i) => (
            <div
              key={i}
              className="bg-dark-card rounded-xl p-4 flex items-center justify-between gap-3"
            >
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2">
                  {TEAM_LOGOS[m.home] && (
                    <Image src={TEAM_LOGOS[m.home]} alt={m.home} width={40} height={40} className="object-contain shrink-0" />
                  )}
                  <span className="font-semibold text-sm sm:text-base">{m.home}</span>
                  <span className="text-gray-500 text-xs font-normal">vs</span>
                  {TEAM_LOGOS[m.away] && (
                    <Image src={TEAM_LOGOS[m.away]} alt={m.away} width={40} height={40} className="object-contain shrink-0" />
                  )}
                  <span className="font-semibold text-sm sm:text-base">{m.away}</span>
                </div>
                <p className="text-xs text-gray-400">{m.date} · {m.time}</p>
              </div>
              <a
                href="/subscribe"
                className="shrink-0 text-xs font-bold text-psl-green border border-psl-green/40 rounded-full px-3 py-1 hover:bg-psl-green/10 transition-colors"
              >
                Notify Me
              </a>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
