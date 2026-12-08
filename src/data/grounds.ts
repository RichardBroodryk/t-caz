import { grounds } from "@/data/worldCup2027";
import { iplGrounds } from "@/data/ipl";

// Every ground with a guide page (World Cup + IPL + any later additions).
export const allGrounds = [...grounds, ...iplGrounds];

export function getAnyGround(slug: string) {
  return allGrounds.find((g) => g.slug === slug);
}
