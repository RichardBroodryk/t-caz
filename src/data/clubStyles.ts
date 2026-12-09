// League and franchise colours for T-CAZ's own badges. These are not the
// leagues' or clubs' logos (those are trademarks): just a circle in the
// team's colours with a short code, and a flag ring for each league.

export type ClubStyle = { code: string; colors: [string, string]; text?: string };

export const clubStyles: Record<string, ClubStyle> = {
  // SA20
  "MI Cape Town": { code: "MICT", colors: ["#004ba0", "#d1ab3e"] },
  "Paarl Royals": { code: "PR", colors: ["#ea1a85", "#254aa5"] },
  "Joburg Super Kings": { code: "JSK", colors: ["#fdb913", "#0c4da2"] },
  "Pretoria Capitals": { code: "PC", colors: ["#17479e", "#e62e2d"] },
  "Durban's Super Giants": { code: "DSG", colors: ["#00a3e0", "#f28b00"] },
  "Sunrisers Eastern Cape": { code: "SEC", colors: ["#f26522", "#111111"] },
  // IPL
  "Mumbai Indians": { code: "MI", colors: ["#004ba0", "#d1ab3e"] },
  "Chennai Super Kings": { code: "CSK", colors: ["#fdb913", "#0c4da2"] },
  "Royal Challengers Bengaluru": { code: "RCB", colors: ["#d71920", "#111111"] },
  "Kolkata Knight Riders": { code: "KKR", colors: ["#3a225d", "#d4af37"] },
  "Delhi Capitals": { code: "DC", colors: ["#17479e", "#ef1b23"] },
  "Gujarat Titans": { code: "GT", colors: ["#1b2133", "#b8a46a"] },
  "Sunrisers Hyderabad": { code: "SRH", colors: ["#f26522", "#111111"] },
  "Rajasthan Royals": { code: "RR", colors: ["#ea1a85", "#254aa5"] },
  "Lucknow Super Giants": { code: "LSG", colors: ["#00a3e0", "#f28b00"] },
  "Punjab Kings": { code: "PBKS", colors: ["#dd1f2d", "#a7a9ac"] },
  // The Hundred
  "London Spirit": { code: "LS", colors: ["#0b2b5c", "#c9a227"] },
  "MI London": { code: "MIL", colors: ["#004ba0", "#d1ab3e"] },
  "Birmingham Phoenix": { code: "BP", colors: ["#f15a22", "#8a1538"] },
  "Manchester Super Giants": { code: "MSG", colors: ["#00a3e0", "#f28b00"] },
  "Sunrisers Leeds": { code: "SL", colors: ["#f26522", "#111111"] },
  "Trent Rockets": { code: "TR", colors: ["#ffd200", "#111111"] },
  "Southern Brave": { code: "SB", colors: ["#0b6e4f", "#c8102e"] },
  "Welsh Fire": { code: "WF", colors: ["#c8102e", "#111111"] },
  // Big Bash
  "Sydney Sixers": { code: "SIX", colors: ["#e5007e", "#8a0050"] },
  "Sydney Thunder": { code: "THU", colors: ["#b6d433", "#111111"] },
  "Melbourne Stars": { code: "STA", colors: ["#00a651", "#00582a"] },
  "Melbourne Renegades": { code: "REN", colors: ["#e31b23", "#111111"] },
  "Brisbane Heat": { code: "HEA", colors: ["#00a5b5", "#004b5a"] },
  "Adelaide Strikers": { code: "STR", colors: ["#00aeef", "#005b8c"] },
  "Perth Scorchers": { code: "SCO", colors: ["#f37021", "#9c3a00"] },
  "Hobart Hurricanes": { code: "HUR", colors: ["#6a2c91", "#3b1456"] },
};

// League badges: the host flag inside a ring in the league's colours.
export type LeagueKey = "sa20" | "ipl" | "the-hundred" | "big-bash" | "cpl";
export const leagueStyles: Record<LeagueKey, { flag: string; ring: [string, string]; label: string }> = {
  sa20: { flag: "za", ring: ["#f26522", "#111111"], label: "SA20" },
  ipl: { flag: "in", ring: ["#1b3c8c", "#f58220"], label: "IPL" },
  "the-hundred": { flag: "gb-eng", ring: ["#111111", "#9aa0a6"], label: "The Hundred" },
  "big-bash": { flag: "au", ring: ["#00843d", "#ffcd00"], label: "Big Bash" },
  cpl: { flag: "", ring: ["#7b0041", "#f2b51c"], label: "CPL" },
};
