// Team nicknames and colours, used for T-CAZ's own colour badges.
// These are NOT the boards' official emblems (those are trademarks):
// each badge is a simple circle in the team's colours with a short code.

export type TeamStyle = {
  code: string; // 2–3 letters shown on the badge
  nickname?: string; // men's team
  womenNickname?: string; // women's team
  colors: [string, string]; // badge gradient
  text?: string; // text colour on the badge (default white)
};

export const teamStyles: Record<string, TeamStyle> = {
  "South Africa": { code: "SA", nickname: "Proteas", womenNickname: "Proteas Women", colors: ["#007a4d", "#ffb612"] },
  India: { code: "IND", nickname: "Men in Blue", womenNickname: "Women in Blue", colors: ["#0a3d91", "#ff9933"] },
  Australia: { code: "AUS", colors: ["#ffcd00", "#00843d"], text: "#0b2a14" },
  Pakistan: { code: "PAK", nickname: "Shaheens", colors: ["#01411c", "#2e8b57"] },
  Afghanistan: { code: "AFG", colors: ["#0066b3", "#d32011"] },
  Zimbabwe: { code: "ZIM", nickname: "Chevrons", womenNickname: "Lady Chevrons", colors: ["#d40000", "#006400"] },
  "New Zealand": { code: "NZ", nickname: "Black Caps", womenNickname: "White Ferns", colors: ["#111111", "#4a4a4a"] },
  England: { code: "ENG", colors: ["#00205b", "#c8102e"] },
  "Sri Lanka": { code: "SL", nickname: "Lions", colors: ["#0f2d6b", "#fdb913"] },
  Bangladesh: { code: "BAN", nickname: "Tigers", womenNickname: "Tigresses", colors: ["#006a4e", "#f42a41"] },
  "West Indies": { code: "WI", nickname: "Windies", colors: ["#7b0041", "#f2b51c"] },
  Namibia: { code: "NAM", nickname: "Eagles", womenNickname: "Capricorn Eagles", colors: ["#003580", "#d21034"] },
  Ireland: { code: "IRE", colors: ["#169b62", "#ff883e"] },
  Scotland: { code: "SCO", colors: ["#005eb8", "#7fb2e5"] },
  Netherlands: { code: "NED", colors: ["#ff6a00", "#21468b"] },
};

export function styleFor(name: string) {
  return teamStyles[name];
}

export function nicknameFor(name: string, women = false) {
  const s = teamStyles[name];
  if (!s) return undefined;
  return women ? s.womenNickname : s.nickname;
}
