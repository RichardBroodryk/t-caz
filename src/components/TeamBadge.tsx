import { nicknameFor, styleFor } from "@/data/teamStyles";

// Round national flag (flag-icons, MIT). West Indies has no national flag,
// so it keeps a colour badge.
const flagFile: Record<string, string> = {
  "South Africa": "za", India: "in", Australia: "au", Pakistan: "pk", Afghanistan: "af",
  Zimbabwe: "zw", "New Zealand": "nz", England: "gb-eng", "Sri Lanka": "lk", Bangladesh: "bd",
  Namibia: "na", Ireland: "ie", Scotland: "gb-sct", Netherlands: "nl",
};

export function TeamBadge({ name, size = 30 }: { name: string; size?: number }) {
  const s = styleFor(name);
  if (!s) return null;
  const f = flagFile[name];
  if (f) {
    return (
      <span className="team-badge flag" style={{ width: size, height: size }} title={name}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/flags/1x1/${f}.svg`} alt="" width={size} height={size} />
      </span>
    );
  }
  return (
    <span
      className="team-badge"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: Math.round(size * (s.code.length > 2 ? 0.32 : 0.4)),
        background: `linear-gradient(135deg, ${s.colors[0]} 0 55%, ${s.colors[1]} 55% 100%)`,
        color: s.text ?? "#fff",
      }}
    >
      {s.code}
    </span>
  );
}

// Badge + name + nickname, e.g. "(SA) South Africa · Proteas".
// Also understands World Cup placeholders like "B2 (South Africa)".
export function TeamName({ name, women = false, nickname = true }: { name: string; women?: boolean; nickname?: boolean }) {
  const seed = name.match(/^(\w+) \((.+)\)$/);
  const team = seed ? seed[2] : name;
  const nick = nickname ? nicknameFor(team, women) : undefined;
  return (
    <span className="team-name">
      <TeamBadge name={team} />
      <span>
        {seed ? <>{seed[1]} ({team})</> : team}
        {nick && <em className="team-nick"> · {nick}</em>}
      </span>
    </span>
  );
}

// "Home v Away" with badges.
export function Matchup({ home, away, women = false }: { home: string; away?: string; women?: boolean }) {
  if (!away) return <TeamName name={home} women={women} />;
  return (
    <span className="matchup">
      <TeamName name={home} women={women} />
      <span className="vs">v</span>
      <TeamName name={away} women={women} />
    </span>
  );
}
