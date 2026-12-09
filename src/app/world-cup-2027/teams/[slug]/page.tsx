import type { Metadata } from "next";
import Link from "next/link";
import { TeamBadge, TeamName } from "@/components/TeamBadge";
import { nicknameFor } from "@/data/teamStyles";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { teams, getTeam, groupMatches, super7Matches, knockouts, opponent, legNote, groupOf } from "@/data/teams2027";
import { getGround, formatDate, type Fixture } from "@/data/worldCup2027";
import TravelEssentials from "@/components/TravelEssentials";
import SisterBanner from "@/components/SisterBanner";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return teams.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTeam(slug);
  if (!t) return {};
  return {
    alternates: { canonical: `/world-cup-2027/teams/${t.slug}/` },
    title: `Follow ${t.name} at the 2027 Cricket World Cup — fixtures & travel`,
    description: `${t.name}'s 2027 Cricket World Cup route: every match, ground and travel leg in South Africa, Zimbabwe and Namibia, plus the likely Super 7 path.`,
  };
}

function Route({ list, label, team }: { list: Fixture[]; label: (f: Fixture) => ReactNode; team?: boolean }) {
  return (
    <ul className="fixture-list">
      {list.map((f, i) => {
        const g = getGround(f.groundSlug)!;
        return (
          <li key={f.date + f.home} style={{ gridTemplateColumns: "110px 1fr" }}>
            <div className="fx-date">{formatDate(f.date)}</div>
            <div className="fx-teams">
              <strong>{label(f)}</strong>
              <span>
                <Link href={`/grounds/${g.slug}/`}>{g.name}, {g.city}</Link>
              </span>
              {team && i > 0 && <span className="leg">✈ {legNote(list[i - 1], f)}</span>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default async function TeamPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const t = getTeam(slug);
  if (!t) notFound();
  const gm = groupMatches(t);
  const s7 = super7Matches(t);
  const route = [...gm, ...s7];
  const cities = Array.from(new Set(route.map((f) => getGround(f.groundSlug)!.city)));

  return (
    <>
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> › <Link href="/world-cup-2027/teams/">Follow your team</Link> › {t.name}
          </div>
          <div className="hero-team">
            <TeamBadge name={t.name} size={64} />
            <div>
              <h1>{t.flag} Follow {t.name}</h1>
              {nicknameFor(t.name) && <p className="tagline">The {nicknameFor(t.name)}</p>}
            </div>
          </div>
          <p className="lead">
            {gm.length} group matches{s7.length ? ` and ${s7.length} likely Super 7 matches` : ""} in {cities.length} cities: {cities.join(", ")}.
          </p>
          <div className="info-row">
            <span className="pill">{t.group}</span>
            {t.seed && <span className="pill">Super 7 seed {t.seed}</span>}
            <span className="pill">All grounds UTC+2</span>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Group stage</h2>
          <p className="section-intro">{groupOf(t).name}:</p>
          <div className="team-chips" style={{ marginBottom: 18 }}>{groupOf(t).teams.map((n) => <TeamName key={n} name={n} nickname={false} />)}</div>
          <Route list={gm} label={(f) => <span className="matchup"><span className="vs">v</span><TeamName name={opponent(f, t)} /></span>} team />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Super 7 (likely)</h2>
          {s7.length ? (
            <>
              <p className="section-intro">
                If {t.name} finish as seed {t.seed}, these are their Super 7 matches. Seeds depend on
                group results, so book flexible or refundable travel for this stage.
              </p>
              <Route list={[gm[gm.length - 1], ...s7]} label={(f) => (f.stage === "Group stage" ? "Last group match" : <span className="matchup"><span className="vs">v</span><TeamName name={opponent(f, t)} /></span>)} team />
            </>
          ) : (
            <p className="section-intro">
              {t.name} are not one of the current Super 7 seeds. If they qualify, their matches will be
              confirmed after the group stage (25 October – 14 November) —{" "}
              <Link href="/world-cup-2027/fixtures/#super-7">see all Super 7 fixtures</Link>.
            </p>
          )}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Semi-finals &amp; Final</h2>
          <Route list={knockouts()} label={(f) => f.home} />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <TravelEssentials />
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <SisterBanner />
        </div>
      </section>
    </>
  );
}
