import { clubStyles, leagueStyles, type LeagueKey } from "@/data/clubStyles";

// A franchise colour badge (T-CAZ's own design, not the club's logo).
export function ClubBadge({ name, size = 30 }: { name: string; size?: number }) {
  const s = clubStyles[name];
  if (!s) return null;
  return (
    <span
      className="team-badge"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * (s.code.length > 3 ? 0.22 : s.code.length > 2 ? 0.3 : 0.38)),
        letterSpacing: s.code.length > 3 ? "-0.02em" : undefined,
        textShadow: "0 0 2px rgba(0,0,0,0.85), 0 1px 1px rgba(0,0,0,0.6)",
        background: `linear-gradient(135deg, ${s.colors[0]} 0 55%, ${s.colors[1]} 55% 100%)`,
        color: "#fff",
      }}
    >
      {s.code}
    </span>
  );
}

// Badge + club name.
export function ClubName({ name }: { name: string }) {
  return (
    <span className="team-name">
      <ClubBadge name={name} />
      <span>{name}</span>
    </span>
  );
}

export function ClubMatchup({ home, away }: { home: string; away: string }) {
  return (
    <span className="matchup">
      <ClubName name={home} />
      <span className="vs">v</span>
      <ClubName name={away} />
    </span>
  );
}

// League badge: host flag inside a ring in the league's colours.
export function LeagueBadge({ league, size = 34 }: { league: LeagueKey; size?: number }) {
  const l = leagueStyles[league];
  return (
    <span
      className="league-badge"
      title={l.label}
      aria-hidden="true"
      style={{ width: size, height: size, background: `conic-gradient(${l.ring[0]} 0 50%, ${l.ring[1]} 50% 100%)` }}
    >
      {l.flag ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/flags/1x1/${l.flag}.svg`} alt="" />
      ) : (
        <span className="league-badge-ball" />
      )}
    </span>
  );
}
