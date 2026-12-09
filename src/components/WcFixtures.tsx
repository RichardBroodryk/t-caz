import Link from "next/link";
import { Matchup } from "@/components/TeamBadge";
import { fixtures, stages, getGround, formatDate } from "@/data/worldCup2027";

// World Cup fixtures grouped by stage; optionally only those at one ground.
export default function WcFixtures({ groundSlug }: { groundSlug?: string }) {
  const list = fixtures.filter((f) => !groundSlug || f.groundSlug === groundSlug);
  return (
    <div className="fixture-rounds">
      {stages
        .filter((st) => list.some((f) => f.stage === st))
        .map((st) => (
          <div key={st} className="fixture-round" id={st.toLowerCase().replace(/\s+/g, "-")}>
            <h3>{st === "Semi-final" ? "Semi-finals" : st}</h3>
            <ul className="fixture-list">
              {list
                .filter((f) => f.stage === st)
                .map((f) => {
                  const g = getGround(f.groundSlug)!;
                  return (
                    <li key={f.date + f.home}>
                      <div className="fx-date">{formatDate(f.date)}</div>
                      <div className="fx-teams">
                        <strong><Matchup home={f.home} away={f.away} /></strong>
                        <span>
                          {groundSlug ? `${g.name}, ${g.city}` : <Link href={`/grounds/${g.slug}/`}>{g.name}, {g.city}</Link>}
                        </span>
                      </div>
                      <div className="fx-time"><span>{f.stage === "Super 7" ? "Teams depend on group results" : ""}</span></div>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
    </div>
  );
}
