import type { Metadata } from "next";
import Link from "next/link";
import { sa20, franchises, sa20KeyFixtures, sa20Sources } from "@/data/sa20";
import { getGround, formatDate } from "@/data/worldCup2027";
import TravelEssentials from "@/components/TravelEssentials";
import SisterBanner from "@/components/SisterBanner";

export const metadata: Metadata = {
  alternates: { canonical: "/sa20/" },
  title: "SA20 2027 fan travel guide — all six grounds",
  description:
    "Betway SA20 Season 5 (17 January – 21 February 2027) travel guide: the six franchises and their home grounds, key dates, the Final at Newlands, and where to stay, eat and drink.",
};

export default function Sa20Page() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Fan travel guide · South Africa</span>
          <h1>SA20 2027</h1>
          <p className="tagline">{sa20.season} · {sa20.datesLabel}</p>
          <p className="lead">
            South Africa&apos;s summer T20 league: six franchises, packed grass
            banks and a Final at Newlands on 21 February. The season opens in
            Gqeberha on 17 January.
          </p>
          <div className="facts">
            <div className="fact"><strong>{sa20.teams}</strong><span>teams</span></div>
            <div className="fact"><strong>6</strong><span>grounds</span></div>
            <div className="fact"><strong>5</strong><span>weeks</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">The six franchises and their grounds</h2>
          <p className="section-intro">Each ground guide covers getting there, where to stay, eat and drink, and day trips.</p>
          <div className="grid">
            {franchises.map((f) => {
              const g = getGround(f.groundSlug)!;
              return (
                <Link key={f.name} href={`/grounds/${g.slug}/`} className="card">
                  <div className="meta">{f.city}</div>
                  <h3>{f.name}</h3>
                  <p>Home: {g.name}</p>
                  <div className="more">Ground &amp; city guide →</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Key dates</h2>
          <ul className="fixture-list">
            {sa20KeyFixtures.map((f) => {
              const g = getGround(f.groundSlug)!;
              return (
                <li key={f.date + f.match}>
                  <div className="fx-date">{formatDate(f.date)}</div>
                  <div className="fx-teams">
                    <strong>{f.match}</strong>
                    <span><Link href={`/grounds/${g.slug}/`}>{g.name}, {g.city}</Link></span>
                  </div>
                  <div className="fx-time">{f.note && <span>{f.note}</span>}</div>
                </li>
              );
            })}
          </ul>
          <p className="section-intro" style={{ marginTop: 16 }}>
            Full fixture list, start times and tickets:{" "}
            <a href={sa20.officialUrl} target="_blank" rel="noopener">official SA20 site</a>. All
            grounds are on South African time (UTC+2).
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Planning a SA20 trip</h2>
            <ul className="list">
              <li><strong>Cape Town double</strong><span>Newlands and Boland Park are about an hour apart — base yourself in Cape Town or the Winelands and see both.</span></li>
              <li><strong>Highveld double</strong><span>The Wanderers and SuperSport Park are about 40 minutes apart by Gautrain or road.</span></li>
              <li><strong>Coast to coast</strong><span>Durban and Gqeberha are a short flight from Johannesburg or Cape Town.</span></li>
              <li><strong>January heat</strong><span>Peak summer and school holidays: sunscreen, hats and water for every match, and book beach towns early.</span></li>
            </ul>
          </div>
          <div>
            <h2 className="section-title">Good to know</h2>
            <ul className="list">
              <li><span>Many matches are evening games — book Uber or Bolt home in advance and agree a pick-up point.</span></li>
              <li><span>Grass-bank tickets sell out fast for weekend games and derbies.</span></li>
              <li><span>Buy tickets only through the official SA20 ticketing partner.</span></li>
            </ul>
          </div>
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
          <p className="section-intro" style={{ marginTop: 24, fontSize: "0.85rem" }}>
            Source:{" "}
            {sa20Sources.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener">{s.label}</a>
            ))}
            . T-CAZ is not affiliated with SA20 or its franchises.
          </p>
        </div>
      </section>
    </>
  );
}
