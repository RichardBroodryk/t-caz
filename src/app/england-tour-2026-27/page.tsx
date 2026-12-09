import type { Metadata } from "next";
import Link from "next/link";
import { englandTour, englandTourSources, tourDates, tourTitle } from "@/data/englandTour";
import { getGround } from "@/data/worldCup2027";
import TravelEssentials from "@/components/TravelEssentials";
import SisterBanner from "@/components/SisterBanner";
import { Matchup } from "@/components/TeamBadge";

export const metadata: Metadata = {
  alternates: { canonical: "/england-tour-2026-27/" },
  title: "England in South Africa 2026/27 — fan travel guide (Tests & ODIs)",
  description:
    "Following England in South Africa: three Tests (Wanderers, Boxing Day at Centurion, New Year at Newlands) and three ODIs (Paarl, Bloemfontein) — dates, grounds, travel and where to stay.",
};

export default function EnglandTourPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Fan travel guide · Tests &amp; ODIs</span>
          <h1>England in South Africa 2026/27</h1>
          <p className="tagline">17 December 2026 – 15 January 2027</p>
          <p className="lead hero-team"><Matchup home="South Africa" away="England" /></p>
          <p className="lead">
            Three Tests and three ODIs over Christmas and New Year: the
            Wanderers, a Boxing Day Test at Centurion, the New Year Test at
            Newlands, then ODIs in Paarl and Bloemfontein.
          </p>
          <div className="facts">
            <div className="fact"><strong>3</strong><span>Tests</span></div>
            <div className="fact"><strong>3</strong><span>ODIs</span></div>
            <div className="fact"><strong>5</strong><span>grounds</span></div>
            <div className="fact"><strong>+2h</strong><span>vs UK (GMT)</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Fixtures</h2>
          <ul className="fixture-list">
            {englandTour.map((m) => {
              const g = getGround(m.groundSlug)!;
              return (
                <li key={m.label} style={{ gridTemplateColumns: "190px 1fr auto" }}>
                  <div className="fx-date">{tourDates(m)}</div>
                  <div className="fx-teams">
                    <strong>{tourTitle(m)}</strong>
                    <span><Link href={`/grounds/${g.slug}/`}>{g.name}, {g.city}</Link></span>
                  </div>
                  <div className="fx-time">{m.note && <span>{m.note}</span>}</div>
                </li>
              );
            })}
          </ul>
          <p className="section-intro" style={{ marginTop: 16 }}>
            South Africa is two hours ahead of the UK in December and January.
            The planned T20I series has been cancelled. Confirm dates with
            Cricket South Africa or the ECB before you book.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Planning the trip</h2>
            <ul className="list">
              <li><strong>Joburg to Centurion</strong><span>The first two Tests are 40 minutes apart — stay in Sandton or Rosebank and use the Gautrain for both, with Christmas in between.</span></li>
              <li><strong>Christmas &amp; New Year</strong><span>Peak holiday season: hotels, flights and car hire cost more and sell out, especially in Cape Town. Book now.</span></li>
              <li><strong>Cape Town base for January</strong><span>The New Year Test at Newlands and the first ODI in Paarl are an hour apart — one base covers both, with the Winelands on the doorstep.</span></li>
              <li><strong>Bloemfontein ODIs</strong><span>Fly from Cape Town (often via Johannesburg) or drive from Johannesburg in about four hours.</span></li>
            </ul>
          </div>
          <div>
            <h2 className="section-title">Good to know</h2>
            <ul className="list">
              <li><span>UK passport holders can usually visit South Africa visa-free — check the latest rules before you travel.</span></li>
              <li><span>It&apos;s summer: hot on the Highveld with afternoon thunderstorms; Cape Town is often windy. Sunscreen and a hat every day.</span></li>
              <li><span>Use Uber or Bolt to and from the ground, and agree a pick-up point after play.</span></li>
              <li><span>Buy tickets only through Cricket South Africa&apos;s official ticketing partner.</span></li>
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
            Sources:{" "}
            {englandTourSources.map((s, i) => (
              <span key={s.url}>{i > 0 && " · "}<a href={s.url} target="_blank" rel="noopener">{s.label}</a></span>
            ))}
            . T-CAZ is not affiliated with Cricket South Africa or the ECB.
          </p>
        </div>
      </section>
    </>
  );
}
