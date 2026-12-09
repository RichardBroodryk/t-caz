import type { Metadata } from "next";
import Link from "next/link";
import { Matchup } from "@/components/TeamBadge";
import { LeagueBadge } from "@/components/ClubBadge";
import { site } from "@/lib/site";
import { grounds, tournament, countryFlag, headlineFixtures, getGround, formatDate } from "@/data/worldCup2027";
import SisterBanner from "@/components/SisterBanner";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 className="hero-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/tcaz-logo.webp" alt="T-CAZ — Travel Cricket Adventure Zone" width={520} height={327} />
          </h1>
          <p className="tagline">{site.tagline}</p>
          <p className="lead">
            Getting to the ground, where to stay, eat, drink and explore — a
            free travel guide for cricket fans on the road, starting with the
            2027 World Cup in Southern Africa.
          </p>
          <div className="btn-row">
            <Link className="btn btn-gold" href="/world-cup-2027/">
              World Cup 2027 guide
            </Link>
            <Link className="btn btn-ghost" href="/grounds/">
              Browse the 12 grounds
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--navy-700)" }}>
            {tournament.hosts} · {tournament.datesLabel}
          </span>
          <h2 className="section-title">Cricket World Cup 2027: your travel hub</h2>
          <p className="section-intro">
            {tournament.teams} teams, {tournament.matches} matches and {tournament.venues} grounds
            across {tournament.countries} countries — from Windhoek and Victoria Falls to Newlands
            and the Final at the Wanderers.
          </p>
          <div className="grid" style={{ marginBottom: 24 }}>
            {headlineFixtures.map((f) => {
                const g = getGround(f.groundSlug)!;
                return (
                  <Link key={f.date} href={`/grounds/${g.slug}/`} className="card">
                    <div className="meta">{formatDate(f.date)}</div>
                    <h3><Matchup home={f.home} away={f.away} /></h3>
                    <p>{g.name}, {g.city}</p>
                    <div className="more">Ground guide →</div>
                  </Link>
                );
              })}
          </div>
          <Link className="btn btn-navy" href="/world-cup-2027/">
            Open the World Cup 2027 hub
          </Link>
        </div>
      </section>

      <section id="grounds" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">The host cities</h2>
          <p className="section-intro">
            Ground access, the best areas to stay, where fans eat and drink, and
            what to see between matches.
          </p>
          <div className="grid">
            {grounds.map((g) => (
              <Link key={g.slug} href={`/grounds/${g.slug}/`} className="card">
                <div className="meta">{countryFlag[g.country]} {g.country}</div>
                <h3>{g.city}</h3>
                <p>{g.intro}</p>
                <div className="more">{g.name} →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">More cricket trips</h2>
          <div className="grid">
            <Link className="card" href="/england-tour-2026-27/">
              <div className="meta">Live now · from 17 Dec</div>
              <h3>England in South Africa</h3>
              <p>Three Tests (incl. Boxing Day and New Year) and three ODIs: dates, grounds and travel.</p>
              <div className="more">Plan the tour →</div>
            </Link>
            <Link className="card" href="/internationals/women/">
              <div className="meta">On now · India women in SA</div>
              <h3>Women&apos;s internationals</h3>
              <p>India women&apos;s Test, ODIs and T20Is in South Africa this December, Australia women from March — plus every women&apos;s series abroad.</p>
              <div className="more">See the women&apos;s series →</div>
            </Link>
            <Link className="card" href="/internationals/men/">
              <div className="meta">Dec 2026 – Mar 2027</div>
              <h3>Men&apos;s internationals</h3>
              <p>Tests, ODIs and T20Is: New Zealand in Australia, Australia in India, Sri Lanka in India and New Zealand.</p>
              <div className="more">See the men&apos;s series →</div>
            </Link>
            <Link className="card" href="/sa20/">
              <div className="meta">Live now</div>
              <h3 className="team-name"><LeagueBadge league="sa20" size={30} />SA20 2027</h3>
              <p>17 January – 21 February: all six franchises, their grounds and the Final at Newlands.</p>
              <div className="more">Plan your SA20 trip →</div>
            </Link>
            <Link className="card" href="/ipl/">
              <div className="meta">Live now</div>
              <h3 className="team-name"><LeagueBadge league="ipl" size={30} />IPL</h3>
              <p>India&apos;s big one: all ten franchise cities, stadium access, where to stay and what to see.</p>
              <div className="more">Plan your IPL trip →</div>
            </Link>
            <Link className="card" href="/big-bash/">
              <div className="meta">On now · to 26 Jan</div>
              <h3 className="team-name"><LeagueBadge league="big-bash" size={30} />Big Bash League</h3>
              <p>Australia&apos;s summer T20: the SCG, MCG, Adelaide Oval and Optus Stadium.</p>
              <div className="more">Plan a BBL trip →</div>
            </Link>
            <Link className="card" href="/the-hundred/">
              <div className="meta">3–29 Aug 2027</div>
              <h3 className="team-name"><LeagueBadge league="the-hundred" size={30} />The Hundred</h3>
              <p>Lord&apos;s, The Oval, Old Trafford and five more grounds across England and Wales.</p>
              <div className="more">Plan a Hundred trip →</div>
            </Link>
          </div>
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
