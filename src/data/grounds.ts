import { grounds } from "@/data/worldCup2027";
import { iplGrounds } from "@/data/ipl";
import { groundPhotos } from "@/data/photos";

// Every ground with a guide page (World Cup + IPL + any later additions).
export const allGrounds = [...grounds, ...iplGrounds].map((g) => ({ ...g, photo: g.photo ?? groundPhotos[g.slug] }));

export function getAnyGround(slug: string) {
  return allGrounds.find((g) => g.slug === slug);
}
