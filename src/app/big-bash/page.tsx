import type { Metadata } from "next";
import LeagueGuide from "@/components/LeagueGuide";
import { getLeague } from "@/data/leagues";

export const metadata: Metadata = {
  alternates: { canonical: "/big-bash/" },
  title: "Big Bash League travel guide — BBL|16 grounds",
  description:
    "Travelling to the Big Bash (BBL|16, to 26 January 2027): the SCG, MCG, Marvel Stadium, the Gabba, Adelaide Oval, Optus Stadium, Bellerive Oval and Sydney Showground — getting there, where to stay and tips.",
};

export default function Page() {
  return <LeagueGuide league={getLeague("big-bash")!} />;
}
