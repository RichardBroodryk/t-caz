import type { Metadata } from "next";
import Link from "next/link";
import { grounds, tournament, sources, countryFlag, groundSummary, type Country } from "@/data/worldCup2027";
import SisterBanner from "@/components/SisterBanner";
import TravelEssentials from "@/components/TravelEssentials";

export const metadata: Metadata = {
  alternates: { canonical: "/world-cup-2027/" },
  title: "Cricket World Cup 2027 — fan travel guide (South Africa, Zimbabwe, Namibia)",
  description:
    "ICC Men's Cricket World Cup 2027 travel guide: all 12 grounds in South Africa, Zimbabwe and Namibia, key dates, getting around, where to stay, eat, drink and explore.",
};

const countries: Country[] = ["South Africa", "Zimbabwe", "Namibia"];

const legs = [
  { route: "Johannesburg ⇄ Cape Town", how: "About 2 hours by air; many flights a day" },
  { route: "Johannesburg ⇄ Centurion", how: "About 40 minutes by Gautrain or road" },
  { route: "Cape Town ⇄ Paarl", how: "About an hour by road" },
  { route: "Johannesburg ⇄ Durban", how: "About 1 hour by air, or 6 hours by road" },
  { route: "Johannesburg ⇄ Bloemfontein", how: "About 1 hour by air, or 4 hours by road" },
  { route: "Gqeberha ⇄ Cape Town", how: "About 1.5 hours by air, or the Garden Route by road (two days to enjoy it)" },
  { route: "Gqeberha ⇄ KuGompo City", how: "About 3 hours by road" },
  { route: "Johannesburg ⇄ Victoria Falls / Harare / Bulawayo", how: "Under 2 hours by air" },
  { route: "Johannesburg / Cape Town ⇄ Windhoek", how: "About 2 hours by air" },
  { route: "Bulawayo ⇄ Victoria Falls", how: "About 5 hours by road, or fly via Johannesburg/Harare" },
];

export default function WorldCupPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Fan travel guide · {tournament.hosts}</span>
          <h1>Cricket World Cup 2027</h1>
          <p className="tagline">{tournament.datesLabel}</p>
          <p className="lead">
            The ICC Men&apos;s Cricket World Cup returns to Africa for the first time
            since 2003. It opens with the Super Series in Windhoek on 2 October;
            the group stage starts with Australia v India at Newlands on 7
            October, and the Final is at the Wanderers on 21 November.
          </p>
          <div className="facts">
            <div className="fact"><strong>{tournament.teams}</strong><span>teams</span></div>
            <div className="fact"><strong>{tournament.matches}</strong><span>matches</span></div>
            <div className="fact"><strong>{tournament.venues}</strong><span>grounds</span></div>
            <div className="fact"><strong>{tournament.countries}</strong><span>countries</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="raz-banner" style={{ marginBottom: 40 }}>
            <div>
              <span className="eyebrow">Plan around the big days</span>
              <h3>All 57 fixtures &amp; home times</h3>
              <p>Every match from the Super Series to the Final, with the ground for each and time differences for India, the UK, Australia and more.</p>
            </div>
            <Link className="btn btn-gold" href="/world-cup-2027/fixtures/">See all fixtures</Link>
          </div>

          <div className="raz-banner" style={{ marginBottom: 40 }}>
            <div>
              <span className="eyebrow">New</span>
              <h3>Follow your team</h3>
              <p>Every team&apos;s matches, grounds and travel legs — plus the likely Super 7 route.</p>
            </div>
            <Link className="btn btn-gold" href="/world-cup-2027/teams/">Find your team</Link>
          </div>

          <h2 className="section-title">How the tournament works</h2>
          <div className="grid">
            {tournament.format.map((f) => (
              <div key={f.stage} className="card">
                <h3>{f.stage}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {countries.map((c) => (
        <section key={c} style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">
              {countryFlag[c]} {c}
            </h2>
            <div className="grid">
              {grounds
                .filter((g) => g.country === c)
                .map((g) => (
                  <Link key={g.slug} href={`/grounds/${g.slug}/`} className="card">
                    <div className="meta">{g.city}{g.cityNote ? ` (${g.cityNote})` : ""}</div>
                    <h3>{g.name}</h3>
                    <p>{groundSummary(g.slug)}</p>
                    <div className="more">Ground &amp; city guide →</div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      ))}

      <section id="travel" style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Getting between grounds</h2>
            <ul className="list">
              {legs.map((l) => (
                <li key={l.route}>
                  <strong>{l.route}</strong>
                  <span>{l.how}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Before you go</h2>
            <ul className="list">
              <li>
                <strong>One time zone</strong>
                <span>All three host countries are on UTC+2 (South African time) for the whole tournament.</span>
              </li>
              <li>
                <strong>Visas</strong>
                <span>Rules differ for South Africa, Zimbabwe and Namibia. Check each country you&apos;ll visit — see <Link href="/world-cup-2027/tickets/">tickets, visas &amp; money</Link>.</span>
              </li>
              <li>
                <strong>Getting around cities</strong>
                <span>Uber and Bolt are the easiest way to get to the ground in South Africa. Pre-book transfers at night.</span>
              </li>
              <li>
                <strong>Weather</strong>
                <span>Spring to early summer: hot inland and in Zimbabwe, changeable in Cape Town. Sunscreen and a hat for every match.</span>
              </li>
              <li>
                <strong>Plugs</strong>
                <span>South Africa uses Type M/N plugs (Zimbabwe and Namibia also use Type D/G in places) — pack a universal adapter.</span>
              </li>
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
            {sources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " · "}
                <a href={s.url} target="_blank" rel="noopener">{s.label}</a>
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
