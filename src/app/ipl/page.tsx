import type { Metadata } from "next";
import Link from "next/link";
import { ClubName, LeagueBadge } from "@/components/ClubBadge";
import { ipl, iplTeams, iplGrounds } from "@/data/ipl";
import BookBox from "@/components/BookBox";
import SisterBanner from "@/components/SisterBanner";

export const metadata: Metadata = {
  alternates: { canonical: "/ipl/" },
  title: "IPL travel guide — all 10 franchise cities and stadiums",
  description:
    "Travelling to the IPL: the ten franchises and their home stadiums in Mumbai, Chennai, Bengaluru, Kolkata, Delhi, Ahmedabad, Hyderabad, Jaipur, Lucknow and Chandigarh — getting there, where to stay, visas and tips.",
};

export default function IplPage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Fan travel guide · India</span>
          <div className="hero-league"><LeagueBadge league="ipl" size={60} /><h1>IPL travel guide</h1></div>
          <p className="tagline">{ipl.seasonLabel} · usually {ipl.usualWindow}</p>
          <p className="lead">
            The world&apos;s biggest T20 league: ten franchises, ten cities and
            some of the loudest crowds in sport. Here&apos;s how to get to every
            stadium, where to stay and what to see between matches.
          </p>
          <div className="facts">
            <div className="fact"><strong>10</strong><span>teams</span></div>
            <div className="fact"><strong>10</strong><span>home cities</span></div>
            <div className="fact"><strong>+3½h</strong><span>vs South Africa</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title" id="grounds">The ten franchises and their stadiums</h2>
          <p className="section-intro">
            The 2027 fixtures are usually published a few weeks before the
            season. Some teams also play a couple of home matches at a second
            venue — check the official schedule.
          </p>
          <div className="grid">
            {iplTeams.map((t) => {
              const g = iplGrounds.find((x) => x.slug === t.groundSlug)!;
              return (
                <Link key={t.short} href={`/grounds/${g.slug}/`} className="card">
                  <div className="meta">{t.city}</div>
                  <h3><ClubName name={t.name} /></h3>
                  <p>{g.name}{g.nickname ? ` (${g.nickname})` : ""}</p>
                  <div className="more">Stadium &amp; city guide →</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Before you go</h2>
            <ul className="list">
              <li><strong>Visa</strong><span>Most visitors need an Indian e-Visa, applied for online before travel — use only the official Indian government site.</span></li>
              <li><strong>Heat</strong><span>April and May are India&apos;s hottest months: often 40°C+ in Delhi, Jaipur, Ahmedabad and Lucknow, humid in Chennai, Mumbai and Kolkata. Bengaluru is milder.</span></li>
              <li><strong>Tickets</strong><span>Sold through each franchise&apos;s official ticketing partner — buy early for big rivalries and weekend matches, and avoid resellers.</span></li>
              <li><strong>Security</strong><span>Strict bag rules at every stadium: often no bags, power banks or coins. Check before you go.</span></li>
            </ul>
          </div>
          <div>
            <h2 className="section-title">Getting between cities</h2>
            <ul className="list">
              <li><strong>Fly</strong><span>India&apos;s domestic airlines connect every IPL city — the quickest way between most of them.</span></li>
              <li><strong>Train</strong><span>Fast trains link some pairs well, such as Delhi–Jaipur and Delhi–Agra. Book in advance.</span></li>
              <li><strong>Getting to the ground</strong><span>Metro serves Mumbai (local train), Delhi, Bengaluru, Kolkata, Chennai (MRTS), Hyderabad and Ahmedabad. Elsewhere use app cabs and leave early.</span></li>
              <li><strong>From South Africa</strong><span>Flights connect Johannesburg to Mumbai and Delhi, directly or via the Gulf.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox place="India" label="India" asia note="Compare prices early: big IPL matches fill hotels fast." />
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <SisterBanner />
          <p className="section-intro" style={{ marginTop: 24, fontSize: "0.85rem" }}>
            Official schedule and news: <a href={ipl.officialUrl} target="_blank" rel="noopener">iplt20.com</a>. T-CAZ is not affiliated with the IPL, the BCCI or any franchise.
          </p>
        </div>
      </section>
    </>
  );
}
