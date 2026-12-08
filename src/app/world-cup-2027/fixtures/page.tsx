import type { Metadata } from "next";
import Link from "next/link";
import {
  keyFixtures,
  getGround,
  formatDate,
  fanTimeZones,
  timeIn,
  officialScheduleUrl,
} from "@/data/worldCup2027";

export const metadata: Metadata = {
  alternates: { canonical: "/world-cup-2027/fixtures/" },
  title: "Cricket World Cup 2027 key fixtures, grounds & home times",
  description:
    "The big dates of the 2027 Cricket World Cup — Super Series, Australia v India, South Africa v New Zealand, India v Pakistan, semi-finals and Final — with grounds and time differences for travelling fans.",
};

export default function FixturesPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/world-cup-2027/">World Cup 2027</Link> › Key fixtures
          </div>
          <h1>Key fixtures &amp; home times</h1>
          <p className="lead">
            The matches the ICC has announced by name, with the ground for each.
            For all 57 matches and start times, use the{" "}
            <a href={officialScheduleUrl} target="_blank" rel="noopener">official ICC schedule</a>.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <ul className="fixture-list">
            {keyFixtures.map((f) => {
              const g = getGround(f.groundSlug)!;
              return (
                <li key={f.date + f.match}>
                  <div className="fx-date">{formatDate(f.date)}</div>
                  <div className="fx-teams">
                    <strong>{f.match}</strong>
                    <span>
                      <Link href={`/grounds/${g.slug}/`}>{g.name}, {g.city}</Link>
                    </span>
                  </div>
                  <div className="fx-time">{f.note && <span>{f.note}</span>}</div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">What time is that at home?</h2>
          <p className="section-intro">
            Every ground is on South African time (UTC+2). This table shows an
            example 10:30 start (local) in early October and in mid-November —
            clocks change in the UK, Europe, Australia, New Zealand and the USA
            during the tournament. Check the official schedule for real start
            times.
          </p>
          <div className="table-wrap">
            <table className="time-table">
              <thead>
                <tr>
                  <th>Where you are</th>
                  <th>10:30 at the ground, 10 Oct</th>
                  <th>10:30 at the ground, 21 Nov</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>South Africa, Zimbabwe, Namibia</td>
                  <td>10:30</td>
                  <td>10:30</td>
                </tr>
                {fanTimeZones.map((z) => (
                  <tr key={z.tz}>
                    <td>{z.label}</td>
                    <td>{timeIn("2027-10-10", "10:30", z.tz)}</td>
                    <td>{timeIn("2027-11-21", "10:30", z.tz)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
