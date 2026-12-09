import Link from "next/link";
import {
  type Gender,
  competitionDates,
  competitions,
  extraSaVenues,
  intlSources,
  matchDates,
  seriesDates,
  seriesEnd,
  seriesFor,
  seriesStart,
  seriesTeams,
  venueNote,
} from "@/data/internationals";
import SeriesStatus from "@/components/SeriesStatus";
import { Matchup } from "@/components/TeamBadge";
import BookBox from "@/components/BookBox";
import SisterBanner from "@/components/SisterBanner";

const copy: Record<Gender, { eyebrow: string; title: string; lead: string; other: { href: string; label: string } }> = {
  women: {
    eyebrow: "Fan travel guide · Women's cricket",
    title: "Women's internationals",
    lead: "Where the women's teams are playing this season — South Africa's home tours first (India now, Australia in March and April), then the series around the world.",
    other: { href: "/internationals/men/", label: "Men's internationals →" },
  },
  men: {
    eyebrow: "Fan travel guide · Men's cricket",
    title: "Men's internationals",
    lead: "Tests, ODIs and T20Is this season — England in South Africa over Christmas and New Year, plus the big series in Australia, India and New Zealand.",
    other: { href: "/internationals/women/", label: "Women's internationals →" },
  },
};

export default function InternationalsPage({ gender }: { gender: Gender }) {
  const c = copy[gender];
  const list = seriesFor(gender).sort((a, b) => {
    const sa = a.host === "South Africa" ? 0 : 1;
    const sb = b.host === "South Africa" ? 0 : 1;
    if (sa !== sb) return sa - sb;
    return (seriesStart(a) ?? "9999").localeCompare(seriesStart(b) ?? "9999");
  });
  const saVenuesUsed = new Set(
    list.flatMap((s) => (s.host === "South Africa" ? s.matches.filter((m) => !m.groundSlug).map((m) => m.city.toLowerCase()) : [])),
  );

  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">{c.eyebrow}</span>
          <h1>{c.title}</h1>
          <p className="tagline">December 2026 – April 2027</p>
          <p className="lead">{c.lead}</p>
          <p className="lead"><Link href={c.other.href}>{c.other.label}</Link></p>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">At a glance</h2>
          <div className="grid">
            {list.map((s) => (
              <a className="card" href={`#${s.slug}`} key={s.slug}>
                <div className="meta">
                  <SeriesStatus start={seriesStart(s)} end={seriesEnd(s)} />
                  {seriesDates(s)}
                </div>
                <h3>{s.flag} {s.title}</h3>
                <p><Matchup home={seriesTeams(s)[1]} away={seriesTeams(s)[0]} women={gender === "women"} /></p>
                <p>{s.summary}</p>
                <div className="more">Dates &amp; grounds →</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {list.map((s) => (
        <section key={s.slug} id={s.slug} style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="series-head">
              <h2 className="section-title">{s.flag} {s.title}</h2>
              <SeriesStatus start={seriesStart(s)} end={seriesEnd(s)} />
            </div>
            <p style={{ margin: "4px 0 10px" }}><Matchup home={seriesTeams(s)[1]} away={seriesTeams(s)[0]} women={gender === "women"} /></p>
            <p className="series-meta">{s.summary} · {seriesDates(s)}</p>
            {s.intro && <p className="section-intro">{s.intro}</p>}

            {s.matches.length > 0 && (
              <ul className="fixture-list">
                {s.matches.map((m) => {
                  const note = s.host === "South Africa" && !m.groundSlug ? venueNote(m.city) : undefined;
                  return (
                    <li key={m.label} style={{ gridTemplateColumns: "170px 1fr" }}>
                      <div className="fx-date">{matchDates(m)}</div>
                      <div className="fx-teams">
                        <strong>{m.label}</strong>
                        <span>
                          {m.groundSlug ? (
                            <Link href={`/grounds/${m.groundSlug}/`}>{m.venue}, {m.city}</Link>
                          ) : m.link ? (
                            <>{m.venue}, {m.city} · <a href={m.link.href} target="_blank" rel="noopener">{m.link.label}</a></>
                          ) : (
                            <>{m.venue}, {m.city}</>
                          )}
                          {note && <span className="venue-note">{note}</span>}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {s.tips && s.tips.length > 0 && (
              <ul className="list" style={{ marginTop: 16 }}>
                {s.tips.map((t) => (
                  <li key={t.title}><strong>{t.title}</strong><span>{t.text}</span></li>
                ))}
              </ul>
            )}
            {s.guideHref && (
              <p style={{ marginTop: 12 }}><Link href={s.guideHref}>Full tour guide: where to stay and getting between grounds →</Link></p>
            )}
          </div>
        </section>
      ))}

      <section id="competitions" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Upcoming competitions</h2>
          <p className="section-intro">Tournaments and leagues coming up. Dates are as announced so far — full travel guides follow where marked.</p>
          <div className="grid">
            {competitions
              .filter((c) => c.gender === gender)
              .map((c) => {
                const inner = (
                  <>
                    <div className="meta">
                      <SeriesStatus start={c.start} end={c.end} />
                      {competitionDates(c)}
                    </div>
                    <h3>{c.flag} {c.name}</h3>
                    <p><strong>{c.where}.</strong> {c.text}</p>
                    {c.href && <div className="more">Travel guide →</div>}
                  </>
                );
                return c.href ? (
                  <Link className="card" href={c.href} key={c.name}>{inner}</Link>
                ) : (
                  <div className="card" key={c.name}>{inner}</div>
                );
              })}
          </div>
        </div>
      </section>

      {saVenuesUsed.size > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">Other South African grounds on this page</h2>
            <ul className="list">
              {Object.values(extraSaVenues)
                .filter((v) => saVenuesUsed.has(v.city.toLowerCase()))
                .map((v) => (
                  <li key={v.city}>
                    <strong>{v.name}, {v.city}</strong>
                    <span>{v.note}</span>
                  </li>
                ))}
            </ul>
          </div>
        </section>
      )}

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox
            place="South Africa"
            label="South Africa"
            note="Following a series in South Africa? Holiday weeks book out fast — compare prices early."
          />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <SisterBanner />
          <p className="section-intro" style={{ marginTop: 24, fontSize: "0.85rem" }}>
            Dates and venues can change: always confirm with the home board before you book. Sources:{" "}
            {intlSources.map((src, i) => (
              <span key={src.url}>{i > 0 && " · "}<a href={src.url} target="_blank" rel="noopener">{src.label}</a></span>
            ))}
            . T-CAZ is not affiliated with the ICC or any cricket board.
          </p>
        </div>
      </section>
    </>
  );
}
