import Link from "next/link";
import type { ReactNode } from "react";
import { ClubMatchup } from "@/components/ClubBadge";
import { sa20Fixtures, sa20Playoffs, franchise, sa20When } from "@/data/sa20";
import { getGround } from "@/data/worldCup2027";

// SA20 fixtures (optionally only those at one ground), with SA, UK and India times.
export default function Sa20Fixtures({ groundSlug, playoffs = true }: { groundSlug?: string; playoffs?: boolean }) {
  const league = sa20Fixtures.filter((m) => !groundSlug || franchise(m.home).groundSlug === groundSlug);
  const po = sa20Playoffs.filter((p) => playoffs && (!groundSlug || p.groundSlug === groundSlug));
  const row = (key: string, title: ReactNode, gSlug: string, start: string, strong = false) => {
    const g = getGround(gSlug)!;
    const w = sa20When(start);
    return (
      <li key={key}>
        <div className="fx-date">{w.day}</div>
        <div className="fx-teams">
          <strong style={strong ? { color: "var(--navy-700)" } : undefined}>{title}</strong>
          <span>
            {groundSlug ? g.name : <Link href={`/grounds/${g.slug}/`}>{g.name}, {g.city}</Link>}
          </span>
        </div>
        <div className="fx-time">
          <span>{w.sa} SA</span>
          <span>UK {w.uk} · India {w.india}</span>
        </div>
      </li>
    );
  };
  return (
    <ul className="fixture-list">
      {league.map((m) =>
        row(m.start + m.home, <ClubMatchup home={franchise(m.home).name} away={franchise(m.away).name} />, franchise(m.home).groundSlug, m.start)
      )}
      {po.map((p) => row(p.stage, p.stage, p.groundSlug, p.start, true))}
    </ul>
  );
}
