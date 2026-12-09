import type { Metadata } from "next";
import Link from "next/link";
import { TeamName } from "@/components/TeamBadge";
import { teams, groupMatches, super7Matches } from "@/data/teams2027";
import { getGround } from "@/data/worldCup2027";

export const metadata: Metadata = {
  alternates: { canonical: "/world-cup-2027/teams/" },
  title: "Follow your team — Cricket World Cup 2027 travel planner",
  description:
    "Every team's 2027 Cricket World Cup route: matches, grounds, travel between cities and the likely Super 7 path, for India, Australia, Pakistan, South Africa, England and more.",
};

export default function TeamsPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> › Follow your team
          </div>
          <h1>Follow your team</h1>
          <p className="lead">
            Pick your team to see every match, the grounds and the travel
            between them — plus where the Super 7 is likely to take you.
          </p>
        </div>
      </section>
      <section>
        <div className="container">
          {["Group A", "Group B"].map((grp) => (
            <div key={grp} style={{ marginBottom: 32 }}>
              <h2 className="section-title">{grp}</h2>
              <div className="grid">
                {teams
                  .filter((t) => t.group === grp)
                  .map((t) => {
                    const cities = Array.from(
                      new Set([...groupMatches(t), ...super7Matches(t)].map((f) => getGround(f.groundSlug)!.city))
                    );
                    return (
                      <Link key={t.slug} href={`/world-cup-2027/teams/${t.slug}/`} className="card">
                        <div className="meta">{t.flag} {t.group}{t.seed ? ` · seed ${t.seed}` : ""}</div>
                        <h3><TeamName name={t.name} /></h3>
                        <p>{cities.join(" · ")}</p>
                        <div className="more">See the route →</div>
                      </Link>
                    );
                  })}
              </div>
            </div>
          ))}
          <p className="section-intro">
            Qualifier A and Qualifier B come through the Super Series in
            Windhoek (2–6 October); their routes will be added once known.
          </p>
        </div>
      </section>
    </>
  );
}
