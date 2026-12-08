import type { Metadata } from "next";
import Link from "next/link";
import { grounds, countryFlag } from "@/data/worldCup2027";
import { iplGrounds, iplTeamAt } from "@/data/ipl";

export const metadata: Metadata = {
  alternates: { canonical: "/grounds/" },
  title: "Cricket ground guides — getting there, where to stay",
  description:
    "Fan guides to cricket grounds: how to get there, where to stay, eat and drink — all 12 Cricket World Cup 2027 grounds and the ten IPL stadiums.",
};

export default function GroundsPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <span className="eyebrow">Ground guides</span>
          <h1>Cricket grounds</h1>
          <p className="lead">
            The 12 grounds of the 2027 World Cup (which also host SA20 and
            Test cricket) and the ten IPL stadiums in India.
          </p>
        </div>
      </section>
      <section>
        <div className="container">
          <h2 className="section-title">Southern Africa — World Cup 2027</h2>
          <div className="grid">
            {grounds.map((g) => (
              <Link key={g.slug} href={`/grounds/${g.slug}/`} className="card">
                <div className="meta">{countryFlag[g.country]} {g.city}</div>
                <h3>{g.name}</h3>
                {g.nickname && <p>&ldquo;{g.nickname}&rdquo;</p>}
                <div className="more">Ground guide →</div>
              </Link>
            ))}
          </div>
          <h2 className="section-title" style={{ marginTop: 40 }}>India — IPL</h2>
          <div className="grid">
            {iplGrounds.map((g) => (
              <Link key={g.slug} href={`/grounds/${g.slug}/`} className="card">
                <div className="meta">{countryFlag[g.country]} {g.city}</div>
                <h3>{g.name}</h3>
                <p>Home of {iplTeamAt(g.slug)?.name}</p>
                <div className="more">Stadium guide →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
