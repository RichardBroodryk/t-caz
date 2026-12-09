import { ClubName, LeagueBadge } from "@/components/ClubBadge";
import type { LeagueKey } from "@/data/clubStyles";
import Link from "next/link";
import type { League } from "@/data/leagues";
import SisterBanner from "@/components/SisterBanner";
import BookBox from "@/components/BookBox";
import DraftNotice from "@/components/DraftNotice";

// One page per overseas league: venues, getting there, where to stay, tips.
export default function LeagueGuide({ league: l }: { league: League }) {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Fan travel guide · {l.country}</span>
          <div className="hero-league"><LeagueBadge league={l.slug as LeagueKey} size={60} /><h1>{l.name}</h1></div>
          <p className="tagline">{l.datesLabel}</p>
          <p className="lead">{l.intro}</p>
          <div className="info-row">
            <span className="pill">{l.venues.length} teams</span>
            <span className="pill">{l.timeNote}</span>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <p className="notice" style={{ marginTop: 0, marginBottom: 28 }}>{l.status}</p>
          <h2 className="section-title">Teams &amp; grounds</h2>
          <div className="grid">
            {l.venues.map((v) => (
              <div key={v.team} className="card">
                <div className="meta">{v.city}</div>
                <h3><ClubName name={v.team} /></h3>
                <p><strong>{v.ground}</strong></p>
                <p style={{ marginTop: 8 }}>🚆 {v.gettingThere}</p>
                <p style={{ marginTop: 8 }}>🛏 Stay: {v.stay}</p>
                {v.extra && (
                  <div className="more"><a href={v.extra.href}>{v.extra.label} →</a></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Good to know</h2>
          <div className="grid">
            {l.tips.map((t) => (
              <div key={t.title} className="card">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox place={l.country} label={l.country} goCity note="Compare prices early: big matches and holiday weeks book out fast." />
          <DraftNotice />
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <SisterBanner />
          <p className="section-intro" style={{ marginTop: 24, fontSize: "0.85rem" }}>
            Official: <a href={l.officialUrl} target="_blank" rel="noopener">{l.officialUrl.replace("https://", "")}</a>
            {l.sources.map((s) => (
              <span key={s.url}> · <a href={s.url} target="_blank" rel="noopener">{s.label}</a></span>
            ))}
            . T-CAZ is independent and not affiliated with the league or its teams.{" "}
            <Link href="/about/">About T-CAZ</Link>
          </p>
        </div>
      </section>
    </>
  );
}
