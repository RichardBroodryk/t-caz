// =====================================================
// T-CAZ — ICC MEN'S CRICKET WORLD CUP 2027 DATA
// South Africa, Zimbabwe and Namibia · 2 Oct – 21 Nov 2027
//
// TOURNAMENT FACTS below come from ICC announcements (see
// `sources`). The full 57-match schedule was supplied by the
// site owner from the ICC fixture announcement (Dec 2026).
// Super 7 teams in brackets are the seeds as they stand now
// (they depend on group results). Start times are left out on
// purpose: T-CAZ is about travel, and times can change.
// =====================================================

export type Source = { label: string; url: string };

export const sources: Source[] = [
  {
    label: "ICC — fixture schedule announced",
    url: "https://www.icc-cricket.com/tournaments/icc-cricket-world-cup-2027/news/fixture-schedule-announced-for-icc-men-s-cricket-world-cup-2027",
  },
  {
    label: "ICC — schedule revealed and ticket ballot opens",
    url: "https://www.icc-cricket.com/media-releases/icc-men-s-cricket-world-cup-2027-schedule-revealed-and-ballot-system-opens",
  },
  {
    label: "ICC — venues and brand revealed",
    url: "https://www.icc-cricket.com/news/men-s-cricket-world-cup-2027-venues-and-brand-revealed",
  },
  {
    label: "ICC — final and semi-final venues",
    url: "https://www.icc-cricket.com/tournaments/icc-cricket-world-cup-2027/news/icc-men-s-cricket-world-cup-final-and-semi-final-venues-revealed",
  },
  {
    label: "ICC — path to 2027: qualifier format",
    url: "https://www.icc-cricket.com/tournaments/icc-cricket-world-cup-2027/news/path-to-2027-world-cup-qualifier-format-confirmed",
  },
];

export const officialScheduleUrl = sources[0].url;
export const officialTicketsUrl = "https://tickets.cricketworldcup.com";

export const tournament = {
  name: "ICC Men's Cricket World Cup 2027",
  shortName: "Cricket World Cup 2027",
  hosts: "South Africa, Zimbabwe & Namibia",
  datesLabel: "2 October – 21 November 2027",
  teams: 14,
  matches: 57,
  venues: 12,
  countries: 3,
  format: [
    {
      stage: "Still to qualify",
      text: "The last four places are decided at the World Cup Qualifier, 26 February – 21 March 2027: West Indies, Ireland, Netherlands, Scotland, Oman and the USA, plus four teams from the playoff in Nepal (ends 21 December 2026, with Namibia among the contenders).",
    },
    {
      stage: "Super Series",
      text: "From 2 October in Windhoek: the three lowest-ranked of the 14 qualified teams play off. The team that comes through joins the group stage.",
    },
    {
      stage: "Group stage",
      text: "From 7 October: 12 teams in two groups of six.",
    },
    {
      stage: "Super 7",
      text: "The top three in each group plus the best fourth-placed team.",
    },
    {
      stage: "Knockouts",
      text: "Semi-finals in Cape Town (17 Nov) and Centurion (18 Nov). Final at the Wanderers, Johannesburg (21 Nov).",
    },
  ],
};

export type Photo = {
  src: string;
  alt: string;
  credit: string;
  sourceUrl?: string;
  license?: { name: string; url: string };
  modified?: string;
  position?: string; // CSS background-position, e.g. "center 75%"
};

export type Country = "South Africa" | "Zimbabwe" | "Namibia" | "India";

export const countryFlag: Record<Country, string> = {
  "South Africa": "🇿🇦",
  Zimbabwe: "🇿🇼",
  Namibia: "🇳🇦",
  India: "🇮🇳",
};

export type Ground = {
  slug: string;
  name: string;
  nickname?: string;
  city: string;
  cityNote?: string; // e.g. former name
  region: string; // province / country region
  country: Country;
  intro: string;
  atWorldCup: string[]; // ICC-announced matches/roles only
  highlights: string[];
  gettingThere: string[];
  stayAreas: { area: string; why: string }[];
  eatDrinkAreas: { area: string; why: string }[];
  sights: { name: string; why: string }[];
  dayTrips: { name: string; why: string }[];
  airport: string;
  goodToKnow?: string[];
  timeNote?: string; // default: UTC+2
  photo?: Photo;
  lat: number;
  lng: number;
  verified: boolean; // travel details checked against official sources
};

export const grounds: Ground[] = [
  {
    slug: "wanderers-johannesburg",
    lat: -26.13,
    lng: 28.06,
    name: "Wanderers Stadium",
    nickname: "The Bullring",
    city: "Johannesburg",
    region: "Gauteng",
    country: "South Africa",
    intro:
      "South Africa's biggest city and host of the Final. The Bullring is famous for its noise, its party atmosphere on the grass banks and the 438 game of 2006.",
    atWorldCup: [
      "India v Pakistan — 10 October 2027",
      "The Final — 21 November 2027",
    ],
    highlights: [
      "In Illovo, in Johannesburg's northern suburbs, close to Sandton and Rosebank",
      "Hosted the 2003 World Cup final",
    ],
    gettingThere: [
      "Gautrain to Sandton or Rosebank station, then a short Uber or Bolt ride",
      "E-hailing (Uber, Bolt) is the easiest way in and out — expect surge pricing after big matches",
      "Agree a pick-up point away from the main gate after the match",
    ],
    stayAreas: [
      { area: "Sandton", why: "Hotels of every level, Gautrain to the airport, short ride to the ground" },
      { area: "Rosebank", why: "Walkable by Joburg standards, Gautrain station, good restaurants" },
      { area: "Melrose Arch", why: "Secure, compact precinct of hotels, bars and restaurants" },
      { area: "Illovo & Parkhurst", why: "Closest to the ground; guesthouses and leafy streets" },
    ],
    eatDrinkAreas: [
      { area: "4th Avenue, Parkhurst", why: "Street of restaurants and pubs — popular before and after cricket" },
      { area: "Rosebank", why: "Keyes Art Mile, the Sunday rooftop market and plenty of bars" },
      { area: "Melrose Arch", why: "Sports bars and restaurants around the piazza" },
      { area: "Maboneng", why: "Arts district in the inner city — best visited by day or with a local guide" },
    ],
    sights: [
      { name: "Apartheid Museum", why: "South Africa's most powerful museum — allow at least two hours" },
      { name: "Constitution Hill", why: "Old prison turned Constitutional Court, with guided tours" },
      { name: "Soweto & Vilakazi Street", why: "Mandela House and the Hector Pieterson Memorial; go with a guided tour" },
    ],
    dayTrips: [
      { name: "Cradle of Humankind", why: "Maropeng and the Sterkfontein Caves, about an hour north-west" },
      { name: "Pilanesberg National Park", why: "Big Five game drives, about 2.5 hours away" },
    ],
    airport: "O.R. Tambo International (JNB). The Gautrain runs from the airport to Sandton in about 15 minutes.",
    goodToKnow: ["Use e-hailing or a pre-booked transfer at night rather than walking"],
    verified: false,
  },
  {
    slug: "supersport-park-centurion",
    lat: -25.86,
    lng: 28.18,
    name: "SuperSport Park",
    city: "Centurion",
    region: "Gauteng",
    country: "South Africa",
    intro:
      "Between Johannesburg and Pretoria, with grass banks made for a day in the sun. Hosts the second semi-final — and Pretoria's jacarandas are in purple bloom in October and November.",
    atWorldCup: [
      "Semi-final 2 — 18 November 2027",
    ],
    highlights: ["Grass banks and a big-match atmosphere", "About 40 minutes from Johannesburg and 20 from Pretoria"],
    gettingThere: [
      "Gautrain to Centurion station, then a short Uber or Bolt ride",
      "From Johannesburg or Pretoria, e-hailing or a hired car is simplest",
      "Allow extra time on the N1 highway on match days",
    ],
    stayAreas: [
      { area: "Centurion", why: "Closest option; hotels around Centurion Mall and the lake" },
      { area: "Pretoria east (Menlyn, Brooklyn, Hatfield)", why: "More choice, restaurants and nightlife" },
      { area: "Sandton", why: "Stay in Joburg and take the Gautrain if you have matches at both grounds" },
    ],
    eatDrinkAreas: [
      { area: "Menlyn Maine, Pretoria", why: "Modern precinct of restaurants and bars" },
      { area: "Brooklyn & Hazelwood, Pretoria", why: "Restaurant streets popular with locals" },
      { area: "Irene Village", why: "Farm-style cafés and markets near Centurion" },
    ],
    sights: [
      { name: "Union Buildings", why: "Seat of government with gardens and the big Mandela statue" },
      { name: "Voortrekker Monument & Freedom Park", why: "Two monuments on facing hills telling different chapters of South African history" },
      { name: "Jacaranda season", why: "Pretoria's streets turn purple from about October to November" },
    ],
    dayTrips: [
      { name: "Dinokeng Game Reserve", why: "Big Five reserve about an hour north of Pretoria" },
      { name: "Cullinan", why: "Historic diamond-mining village with mine tours" },
    ],
    airport: "O.R. Tambo International (JNB), about 35–45 minutes by road, or by Gautrain via Marlboro or Rhodesfield.",
    verified: false,
  },
  {
    slug: "newlands-cape-town",
    lat: -33.97,
    lng: 18.47,
    name: "Newlands Cricket Ground",
    city: "Cape Town",
    region: "Western Cape",
    country: "South Africa",
    intro:
      "Cricket under Table Mountain. Cape Town opens the group stage, hosts the Proteas' first match and the first semi-final — and is the best base in the country for a long trip.",
    atWorldCup: [
      "Australia v India — 7 October 2027 (first group-stage match)",
      "South Africa v New Zealand — 9 October 2027",
      "Semi-final 1 — 17 November 2027",
    ],
    highlights: [
      "One of the world's most beautiful grounds, with Devil's Peak behind the oaks",
      "In the leafy southern suburbs, about 15–20 minutes from the city centre",
    ],
    gettingThere: [
      "Uber or Bolt is the easiest way to get there from the City Bowl, Sea Point or the Waterfront",
      "Newlands station (Southern Line) is a short walk from the ground — check that services are running before relying on the train",
      "Roads around the ground are busy on match days; leave early",
    ],
    stayAreas: [
      { area: "V&A Waterfront", why: "Safe, walkable, full of restaurants — the classic first-timer base" },
      { area: "City Bowl & Gardens", why: "Central, near Kloof and Bree Street restaurants" },
      { area: "Sea Point & Green Point", why: "Promenade walks, sea views, good value apartments" },
      { area: "Newlands, Claremont & Rondebosch", why: "Close to the ground in the southern suburbs" },
    ],
    eatDrinkAreas: [
      { area: "Bree Street", why: "The city's main restaurant and bar strip" },
      { area: "Kloof Street", why: "Cafés, restaurants and bars under Table Mountain" },
      { area: "V&A Waterfront", why: "Food market, sports bars and harbour views" },
      { area: "Claremont", why: "Closest busy restaurant area to Newlands" },
    ],
    sights: [
      { name: "Table Mountain", why: "Cable car or hike — go early on a clear, still day" },
      { name: "Kirstenbosch National Botanical Garden", why: "Right next door to Newlands; the tree-canopy walkway is a highlight" },
      { name: "Robben Island", why: "Ferry and tour from the Waterfront — book ahead" },
      { name: "Boulders Beach", why: "The African penguin colony near Simon's Town" },
      { name: "Sunset catamaran cruise", why: "Table Bay at sunset, about 1.5 hours on the water" },
    ],
    dayTrips: [
      { name: "Cape Point & the peninsula", why: "Chapman's Peak Drive, Boulders and the Cape of Good Hope in one day" },
      { name: "Stellenbosch & Franschhoek", why: "The Winelands, under an hour away" },
      { name: "Hermanus", why: "Southern right whales are usually still around in October and November" },
      { name: "Constantia wine route", why: "Groot Constantia, South Africa's oldest wine estate, is about 20 minutes' drive from Newlands" },
    ],
    airport: "Cape Town International (CPT), about 20–25 minutes from the city centre.",
    verified: false,
  },
  {
    slug: "kingsmead-durban",
    lat: -29.85,
    lng: 31.03,
    name: "Kingsmead Cricket Ground",
    city: "Durban",
    region: "KwaZulu-Natal",
    country: "South Africa",
    intro:
      "Warm water, curry and cricket a few blocks from the beach. Durban is South Africa's holiday city and home of the bunny chow.",
    atWorldCup: [],
    highlights: ["Close to the beachfront and Moses Mabhida Stadium", "Humid coastal weather — sea breezes can help the seamers"],
    gettingThere: [
      "Uber or Bolt from Umhlanga or the beachfront is quick and simple",
      "From beachfront hotels it is a short ride; avoid walking alone after dark",
    ],
    stayAreas: [
      { area: "Umhlanga", why: "Popular, secure resort area north of the city with beach hotels" },
      { area: "Golden Mile beachfront", why: "Closest to the ground; promenade and beaches" },
      { area: "Morningside & Berea", why: "Guesthouses near Florida Road's restaurants" },
    ],
    eatDrinkAreas: [
      { area: "Florida Road, Morningside", why: "Durban's best-known strip of bars and restaurants" },
      { area: "Umhlanga Village", why: "Restaurants and cocktail bars near the lighthouse" },
      { area: "The beachfront promenade", why: "Casual spots and sundowners by the sea" },
    ],
    sights: [
      { name: "uShaka Marine World", why: "Aquarium and water park on the beachfront" },
      { name: "Moses Mabhida Stadium", why: "SkyCar to the top of the arch, or the giant swing" },
      { name: "Bunny chow", why: "Hollowed-out bread loaf filled with curry — Durban's signature dish" },
    ],
    dayTrips: [
      { name: "Valley of a Thousand Hills", why: "Zulu culture and views, under an hour inland" },
      { name: "Hluhluwe-iMfolozi Park", why: "Big Five and rhino, about three hours north — better overnight" },
      { name: "Drakensberg", why: "Mountain hiking, about three hours away" },
    ],
    airport: "King Shaka International (DUR), about 30–40 minutes north of the city.",
    verified: false,
  },
  {
    slug: "st-georges-park-gqeberha",
    lat: -33.96,
    lng: 25.61,
    name: "St George's Park",
    city: "Gqeberha",
    cityNote: "formerly Port Elizabeth",
    region: "Eastern Cape",
    country: "South Africa",
    intro:
      "South Africa's oldest Test ground (the country's first Test was played here in 1889), famous for its brass band. Gqeberha is the gateway to Addo's elephants.",
    atWorldCup: [],
    highlights: ["The St George's Park brass band", "Set in a historic park in the city centre"],
    gettingThere: [
      "Uber or Bolt from Summerstrand or the beachfront is about 10 minutes",
      "The airport is close to the city, so arrival days are easy",
    ],
    stayAreas: [
      { area: "Summerstrand", why: "Beachfront hotels, the Boardwalk and quiet streets" },
      { area: "Humewood", why: "Beachfront between the city and Summerstrand" },
      { area: "Richmond Hill", why: "Guesthouses close to Stanley Street's restaurants" },
    ],
    eatDrinkAreas: [
      { area: "Stanley Street, Richmond Hill", why: "The city's restaurant street, close to the ground" },
      { area: "The Boardwalk, Summerstrand", why: "Restaurants, casino and beachfront bars" },
    ],
    sights: [
      { name: "Donkin Reserve & Route 67", why: "City-centre heritage walk with public art" },
      { name: "Nelson Mandela Bay beaches", why: "Warm Indian Ocean beaches along Summerstrand" },
    ],
    dayTrips: [
      { name: "Addo Elephant National Park", why: "Hundreds of elephants, about an hour away — self-drive or guided" },
      { name: "Jeffreys Bay", why: "World-famous surf town, about an hour west" },
      { name: "Tsitsikamma", why: "Storms River Mouth and the Garden Route, about two hours west" },
    ],
    airport: "Chief Dawid Stuurman International (PLZ), about 10 minutes from the city.",
    verified: false,
  },
  {
    slug: "boland-park-paarl",
    lat: -33.73,
    lng: 18.96,
    name: "Boland Park",
    city: "Paarl",
    region: "Western Cape",
    country: "South Africa",
    intro:
      "A small, scenic ground in the Cape Winelands, under Paarl Mountain. Combine the cricket with wine farms, Franschhoek and Stellenbosch.",
    atWorldCup: [],
    highlights: ["Intimate ground with mountain views", "About an hour's drive from Cape Town"],
    gettingThere: [
      "Most fans drive or take an Uber from Cape Town (about 50–60 minutes on the N1)",
      "Hire a car if you plan to tour the Winelands — and agree a designated driver",
      "Staying in Paarl or Stellenbosch makes match day much easier",
    ],
    stayAreas: [
      { area: "Paarl", why: "Guesthouses and wine-farm stays close to the ground" },
      { area: "Franschhoek", why: "Boutique hotels and the Winelands' best restaurants, about 30 minutes away" },
      { area: "Stellenbosch", why: "Lively university town, about 30 minutes away" },
      { area: "Cape Town", why: "Day-trip in if you're based in the city for Newlands" },
    ],
    eatDrinkAreas: [
      { area: "Paarl Main Street", why: "Long historic street of restaurants and cafés" },
      { area: "Franschhoek main road", why: "Famous food village" },
      { area: "Stellenbosch town centre", why: "Bars, restaurants and student nightlife" },
    ],
    sights: [
      { name: "Paarl Mountain", why: "Granite domes and walks above the town" },
      { name: "Afrikaans Language Monument", why: "Hilltop monument with wide views over the valley" },
    ],
    dayTrips: [
      { name: "Franschhoek Wine Tram", why: "Hop-on, hop-off wine-farm tour" },
      { name: "Stellenbosch", why: "Oak-lined streets, wine farms and museums" },
    ],
    airport: "Cape Town International (CPT), about 45–50 minutes by road.",
    verified: false,
  },
  {
    slug: "mangaung-oval-bloemfontein",
    lat: -29.12,
    lng: 26.21,
    name: "Mangaung Oval",
    city: "Bloemfontein",
    region: "Free State",
    country: "South Africa",
    intro:
      "The 'City of Roses' in the heart of the country — easy-going, affordable and a natural stop on a road trip between Johannesburg and the coast.",
    atWorldCup: [],
    highlights: ["Next to the Free State Stadium and Loch Logan Waterfront", "Dry, hot days in October and November"],
    gettingThere: [
      "Walkable from Loch Logan Waterfront and nearby hotels",
      "Uber and Bolt work in Bloemfontein; a car is useful for getting around",
    ],
    stayAreas: [
      { area: "Around Loch Logan Waterfront", why: "Closest to the ground, restaurants on the doorstep" },
      { area: "Westdene & Brandwag", why: "Guesthouses near Second Avenue's restaurants" },
    ],
    eatDrinkAreas: [
      { area: "Second Avenue, Westdene", why: "Bloemfontein's main restaurant and pub strip" },
      { area: "Loch Logan Waterfront", why: "Restaurants and sports bars next to the ground" },
    ],
    sights: [
      { name: "Naval Hill", why: "Giraffes and city views in the Franklin Game Reserve, inside the city" },
      { name: "Anglo-Boer War Museum & National Women's Monument", why: "Moving history of the South African War" },
      { name: "Oliewenhuis Art Museum", why: "Art museum in a former presidential residence with gardens" },
    ],
    dayTrips: [
      { name: "Gariep Dam", why: "South Africa's largest dam, about two hours south" },
      { name: "Clarens & Golden Gate", why: "Mountain village and sandstone cliffs, about three hours east — better overnight" },
    ],
    airport: "Bram Fischer International (BFN), about 15 minutes from the city. Johannesburg is about four hours by road.",
    verified: false,
  },
  {
    slug: "buffalo-park-kugompo",
    lat: -33.0,
    lng: 27.9,
    name: "Buffalo Park",
    city: "KuGompo City",
    cityNote: "formerly East London",
    region: "Eastern Cape",
    country: "South Africa",
    intro:
      "South Africa's only river port city, with a laid-back beachfront and the Wild Coast on its doorstep.",
    atWorldCup: [],
    highlights: ["Compact ground with a friendly, local feel", "Close to the beachfront"],
    gettingThere: [
      "A short Uber or Bolt ride from the Quigney beachfront",
      "Car hire is useful for beaches and the Wild Coast",
    ],
    stayAreas: [
      { area: "Quigney beachfront", why: "Hotels on the Esplanade, close to the ground" },
      { area: "Nahoon & Beacon Bay", why: "Quieter suburbs near Nahoon beach" },
    ],
    eatDrinkAreas: [
      { area: "The Esplanade, Quigney", why: "Seafront restaurants and bars" },
      { area: "Vincent", why: "Restaurants around Vincent Park" },
    ],
    sights: [
      { name: "East London Museum", why: "Home of the famous coelacanth, the 'living fossil' found here in 1938" },
      { name: "Nahoon Reef", why: "One of South Africa's best-known surf spots" },
    ],
    dayTrips: [
      { name: "The Wild Coast", why: "Dramatic, unspoilt coastline to the north-east" },
      { name: "Hogsback", why: "Forests and waterfalls in the Amathole Mountains, about 2.5 hours inland" },
    ],
    airport: "King Phalo Airport (ELS), about 15 minutes from the city.",
    verified: false,
  },
  {
    slug: "harare-sports-club",
    lat: -17.81,
    lng: 31.05,
    name: "Harare Sports Club",
    city: "Harare",
    region: "Mashonaland",
    country: "Zimbabwe",
    intro:
      "Zimbabwe's leafy capital and its historic home of cricket, with the members' clubhouse and jacaranda trees around the ground.",
    atWorldCup: [],
    highlights: ["Next to the city centre and the Avenues", "October is the hottest month — bring a hat"],
    gettingThere: [
      "A short taxi ride from most hotels in the northern suburbs",
      "Ask your hotel to book a trusted taxi, or use a local ride app",
    ],
    stayAreas: [
      { area: "Avondale & Belgravia", why: "Close to the ground, with shops and restaurants" },
      { area: "Borrowdale", why: "Upmarket northern suburb with hotels and Sam Levy's Village" },
      { area: "Highlands", why: "Quiet guesthouses in the northern suburbs" },
    ],
    eatDrinkAreas: [
      { area: "Sam Levy's Village, Borrowdale", why: "Open-air shopping village with restaurants" },
      { area: "Avondale", why: "Cafés and restaurants close to the ground" },
    ],
    sights: [
      { name: "National Gallery of Zimbabwe", why: "Zimbabwean art and stone sculpture" },
      { name: "Mukuvisi Woodlands", why: "Walking and game viewing on the edge of the city" },
      { name: "Domboshava", why: "Granite hill with ancient rock paintings, about 30 km away" },
    ],
    dayTrips: [
      { name: "Lake Chivero", why: "Recreational park and game reserve about 30 km from Harare" },
      { name: "Great Zimbabwe", why: "The stone city that gave the country its name — about four to five hours away, so stay overnight" },
    ],
    airport: "Robert Gabriel Mugabe International (HRE), about 20–30 minutes from the city.",
    goodToKnow: [
      "US dollars are widely used — carry small notes",
      "Check whether you need a visa; many nationalities can get one on arrival. The KAZA UniVisa covers Zimbabwe and Zambia",
    ],
    verified: false,
  },
  {
    slug: "queens-sports-club-bulawayo",
    lat: -20.16,
    lng: 28.59,
    name: "Queens Sports Club",
    city: "Bulawayo",
    region: "Matabeleland",
    country: "Zimbabwe",
    intro:
      "Zimbabwe's second city, with wide colonial-era streets and two UNESCO World Heritage Sites close by.",
    atWorldCup: [],
    highlights: ["Close to the city centre", "A historic Test venue"],
    gettingThere: ["A short taxi ride from city-centre and suburban hotels — ask your hotel to arrange one"],
    stayAreas: [
      { area: "City centre", why: "Closest to the ground" },
      { area: "Suburbs & Hillside", why: "Guesthouses and lodges in quiet, leafy areas" },
    ],
    eatDrinkAreas: [{ area: "Suburbs & city centre", why: "Ask locally — many of the best spots are small and family-run" }],
    sights: [
      { name: "Natural History Museum of Zimbabwe", why: "One of Africa's largest natural history collections" },
      { name: "Bulawayo Railway Museum", why: "Steam locomotives and railway history" },
    ],
    dayTrips: [
      { name: "Matobo National Park", why: "Granite hills, rock art and rhino tracking — UNESCO-listed, about 35 km south" },
      { name: "Khami Ruins", why: "UNESCO-listed stone ruins about 22 km west" },
    ],
    airport: "Joshua Mqabuko Nkomo International (BUQ), about 25 minutes from the city.",
    goodToKnow: ["US dollars are widely used — carry small notes"],
    verified: false,
  },
  {
    slug: "victoria-falls",
    lat: -17.93,
    lng: 25.84,
    name: "Fale Mosi-oa-Tunya International Cricket Stadium",
    city: "Victoria Falls",
    region: "Matabeleland North",
    country: "Zimbabwe",
    intro:
      "A brand-new ground a short trip from one of the natural wonders of the world. Victoria Falls is the bucket-list stop of this World Cup.",
    atWorldCup: [
      "Zimbabwe v India — 24 October 2027, the last match of the group stage",
      "First World Cup cricket ever played at Victoria Falls",
    ],
    highlights: ["Newly built for the World Cup", "October and November are very hot — often over 35°C"],
    gettingThere: [
      "Ask your lodge or hotel about match-day transfers — the town is small and most stays arrange transport",
      "Organised match-day shuttles may be announced closer to the tournament",
    ],
    stayAreas: [
      { area: "Victoria Falls town", why: "Walk to the Falls, restaurants and activity operators" },
      { area: "Zambezi riverside lodges", why: "Upstream of the Falls, with sunset views" },
      { area: "Livingstone, Zambia", why: "Across the bridge — a good option if Zimbabwe-side stays are full (needs a Zambia visa or the KAZA UniVisa)" },
    ],
    eatDrinkAreas: [{ area: "Victoria Falls town centre", why: "Restaurants and bars within walking distance of most hotels" }],
    sights: [
      { name: "Victoria Falls rainforest walk", why: "October–November is low-water season: the Zimbabwe side still has the best views" },
      { name: "Victoria Falls Bridge", why: "Bridge walk, bungee and border views" },
      { name: "Zambezi sunset cruise", why: "Hippos, elephants and a drink on the river" },
      { name: "White-water rafting", why: "Low water from about August to December is the best rafting season" },
    ],
    dayTrips: [
      { name: "Chobe National Park, Botswana", why: "Huge elephant herds, about 1.5 hours away via Kasane (passport needed)" },
      { name: "Hwange National Park", why: "Zimbabwe's largest park, about two hours south" },
    ],
    airport: "Victoria Falls International (VFA), about 20 minutes from town. Direct flights from Johannesburg take under two hours.",
    goodToKnow: [
      "US dollars are widely used — carry small notes",
      "The KAZA UniVisa lets many nationalities cross between Zimbabwe and Zambia (and day trips to Chobe)",
      "Book accommodation early: the town has limited rooms",
    ],
    verified: false,
  },
  {
    slug: "namibia-cricket-ground-windhoek",
    lat: -22.56,
    lng: 17.08,
    name: "Namibia Cricket Ground",
    city: "Windhoek",
    region: "Khomas",
    country: "Namibia",
    intro:
      "Namibia's highland capital hosts its first senior ICC global tournament, starting with the Super Series that opens the World Cup. The perfect start to a desert road trip.",
    atWorldCup: [
      "Super Series — 2, 4 and 6 October 2027 (opening matches of the tournament)",
      "England v Sri Lanka — 13 October 2027 (Windhoek's last match)",
    ],
    highlights: ["First senior ICC global tournament in Namibia", "Windhoek is at about 1,650 m — the ball can fly"],
    gettingThere: [
      "A short taxi ride from central Windhoek and Klein Windhoek — ask your hotel to book a registered taxi",
      "Car hire is the norm in Namibia if you plan to travel on",
    ],
    stayAreas: [
      { area: "Klein Windhoek", why: "Guesthouses and restaurants a few minutes from the centre" },
      { area: "City centre", why: "Hotels near Independence Avenue" },
      { area: "Eros & Ludwigsdorf", why: "Quiet suburbs with lodges, close to the airport road" },
    ],
    eatDrinkAreas: [
      { area: "Klein Windhoek", why: "The city's best restaurants and bars" },
      { area: "Independence Avenue", why: "Cafés and German-style bakeries in the centre" },
    ],
    sights: [
      { name: "Christuskirche", why: "Windhoek's landmark church" },
      { name: "Independence Memorial Museum", why: "Namibia's road to independence, with a rooftop view" },
    ],
    dayTrips: [
      { name: "Daan Viljoen Game Reserve", why: "Hiking and game viewing about 25 km west" },
      { name: "Sossusvlei & Etosha", why: "Red dunes or Namibia's great game park — each about five hours away, so plan overnight stays" },
    ],
    airport: "Hosea Kutako International (WDH), about 45 km east of the city (40–45 minutes).",
    goodToKnow: [
      "The South African rand is accepted alongside the Namibian dollar",
      "Namibia introduced visa requirements for many nationalities in 2025 — check before you travel",
    ],
    verified: false,
  },
];

export function getGround(slug: string) {
  return grounds.find((g) => g.slug === slug);
}

export type Stage = "Super Series" | "Group stage" | "Super 7" | "Semi-final" | "Final";

export type Fixture = {
  stage: Stage;
  date: string; // ISO date (all grounds are UTC+2)
  home: string; // team, seed like "A2 (Australia)", or match name
  away?: string;
  groundSlug: string;
};

export const groups: { name: string; teams: string[] }[] = [
  { name: "Group A", teams: ["India", "Australia", "Pakistan", "Afghanistan", "Zimbabwe", "Qualifier A"] },
  { name: "Group B", teams: ["South Africa", "New Zealand", "England", "Sri Lanka", "Bangladesh", "Qualifier B"] },
];

export const stages: Stage[] = ["Super Series", "Group stage", "Super 7", "Semi-final", "Final"];

// All 57 matches. QF1–QF3 = the three Super Series teams; Qualifier A/B =
// the teams that come through into each group. Super 7: seed (current team).
export const fixtures: Fixture[] = [
  { stage: "Super Series", date: "2027-10-02", home: "QF1", away: "QF3", groundSlug: "namibia-cricket-ground-windhoek" },
  { stage: "Super Series", date: "2027-10-04", home: "QF1", away: "QF2", groundSlug: "namibia-cricket-ground-windhoek" },
  { stage: "Super Series", date: "2027-10-06", home: "QF2", away: "QF3", groundSlug: "namibia-cricket-ground-windhoek" },
  { stage: "Group stage", date: "2027-10-07", home: "India", away: "Australia", groundSlug: "newlands-cape-town" },
  { stage: "Group stage", date: "2027-10-08", home: "Pakistan", away: "Afghanistan", groundSlug: "supersport-park-centurion" },
  { stage: "Group stage", date: "2027-10-08", home: "England", away: "Bangladesh", groundSlug: "namibia-cricket-ground-windhoek" },
  { stage: "Group stage", date: "2027-10-09", home: "Zimbabwe", away: "Qualifier A", groundSlug: "queens-sports-club-bulawayo" },
  { stage: "Group stage", date: "2027-10-09", home: "South Africa", away: "New Zealand", groundSlug: "newlands-cape-town" },
  { stage: "Group stage", date: "2027-10-10", home: "India", away: "Pakistan", groundSlug: "wanderers-johannesburg" },
  { stage: "Group stage", date: "2027-10-10", home: "Sri Lanka", away: "Qualifier B", groundSlug: "namibia-cricket-ground-windhoek" },
  { stage: "Group stage", date: "2027-10-11", home: "Zimbabwe", away: "Afghanistan", groundSlug: "queens-sports-club-bulawayo" },
  { stage: "Group stage", date: "2027-10-12", home: "Australia", away: "Qualifier A", groundSlug: "boland-park-paarl" },
  { stage: "Group stage", date: "2027-10-12", home: "New Zealand", away: "Bangladesh", groundSlug: "buffalo-park-kugompo" },
  { stage: "Group stage", date: "2027-10-13", home: "England", away: "Sri Lanka", groundSlug: "namibia-cricket-ground-windhoek" },
  { stage: "Group stage", date: "2027-10-13", home: "South Africa", away: "Qualifier B", groundSlug: "boland-park-paarl" },
  { stage: "Group stage", date: "2027-10-14", home: "India", away: "Afghanistan", groundSlug: "supersport-park-centurion" },
  { stage: "Group stage", date: "2027-10-15", home: "Pakistan", away: "Qualifier A", groundSlug: "mangaung-oval-bloemfontein" },
  { stage: "Group stage", date: "2027-10-15", home: "Zimbabwe", away: "Australia", groundSlug: "harare-sports-club" },
  { stage: "Group stage", date: "2027-10-16", home: "Sri Lanka", away: "Bangladesh", groundSlug: "kingsmead-durban" },
  { stage: "Group stage", date: "2027-10-16", home: "South Africa", away: "England", groundSlug: "st-georges-park-gqeberha" },
  { stage: "Group stage", date: "2027-10-17", home: "India", away: "Qualifier A", groundSlug: "mangaung-oval-bloemfontein" },
  { stage: "Group stage", date: "2027-10-17", home: "New Zealand", away: "Qualifier B", groundSlug: "harare-sports-club" },
  { stage: "Group stage", date: "2027-10-18", home: "Australia", away: "Afghanistan", groundSlug: "buffalo-park-kugompo" },
  { stage: "Group stage", date: "2027-10-19", home: "Zimbabwe", away: "Pakistan", groundSlug: "harare-sports-club" },
  { stage: "Group stage", date: "2027-10-19", home: "South Africa", away: "Bangladesh", groundSlug: "kingsmead-durban" },
  { stage: "Group stage", date: "2027-10-20", home: "New Zealand", away: "Sri Lanka", groundSlug: "wanderers-johannesburg" },
  { stage: "Group stage", date: "2027-10-20", home: "England", away: "Qualifier B", groundSlug: "harare-sports-club" },
  { stage: "Group stage", date: "2027-10-21", home: "Afghanistan", away: "Qualifier A", groundSlug: "buffalo-park-kugompo" },
  { stage: "Group stage", date: "2027-10-22", home: "Australia", away: "Pakistan", groundSlug: "boland-park-paarl" },
  { stage: "Group stage", date: "2027-10-22", home: "South Africa", away: "Sri Lanka", groundSlug: "wanderers-johannesburg" },
  { stage: "Group stage", date: "2027-10-23", home: "England", away: "New Zealand", groundSlug: "st-georges-park-gqeberha" },
  { stage: "Group stage", date: "2027-10-23", home: "Bangladesh", away: "Qualifier B", groundSlug: "supersport-park-centurion" },
  { stage: "Group stage", date: "2027-10-24", home: "Zimbabwe", away: "India", groundSlug: "victoria-falls" },
  { stage: "Super 7", date: "2027-10-25", home: "A2 (Australia)", away: "B3 (Sri Lanka)", groundSlug: "wanderers-johannesburg" },
  { stage: "Super 7", date: "2027-10-26", home: "B1 (New Zealand)", away: "A3 (Pakistan)", groundSlug: "st-georges-park-gqeberha" },
  { stage: "Super 7", date: "2027-10-27", home: "B2 (South Africa)", away: "AB4 (England)", groundSlug: "supersport-park-centurion" },
  { stage: "Super 7", date: "2027-10-28", home: "A1 (India)", away: "A2 (Australia)", groundSlug: "victoria-falls" },
  { stage: "Super 7", date: "2027-10-29", home: "B1 (New Zealand)", away: "B3 (Sri Lanka)", groundSlug: "buffalo-park-kugompo" },
  { stage: "Super 7", date: "2027-10-30", home: "A3 (Pakistan)", away: "AB4 (England)", groundSlug: "victoria-falls" },
  { stage: "Super 7", date: "2027-10-31", home: "B2 (South Africa)", away: "A1 (India)", groundSlug: "wanderers-johannesburg" },
  { stage: "Super 7", date: "2027-11-01", home: "A2 (Australia)", away: "B1 (New Zealand)", groundSlug: "victoria-falls" },
  { stage: "Super 7", date: "2027-11-02", home: "B3 (Sri Lanka)", away: "AB4 (England)", groundSlug: "newlands-cape-town" },
  { stage: "Super 7", date: "2027-11-03", home: "B2 (South Africa)", away: "A3 (Pakistan)", groundSlug: "kingsmead-durban" },
  { stage: "Super 7", date: "2027-11-04", home: "A1 (India)", away: "B1 (New Zealand)", groundSlug: "boland-park-paarl" },
  { stage: "Super 7", date: "2027-11-05", home: "A2 (Australia)", away: "AB4 (England)", groundSlug: "kingsmead-durban" },
  { stage: "Super 7", date: "2027-11-06", home: "B2 (South Africa)", away: "B3 (Sri Lanka)", groundSlug: "mangaung-oval-bloemfontein" },
  { stage: "Super 7", date: "2027-11-07", home: "A1 (India)", away: "A3 (Pakistan)", groundSlug: "newlands-cape-town" },
  { stage: "Super 7", date: "2027-11-08", home: "B1 (New Zealand)", away: "AB4 (England)", groundSlug: "kingsmead-durban" },
  { stage: "Super 7", date: "2027-11-09", home: "B2 (South Africa)", away: "A2 (Australia)", groundSlug: "st-georges-park-gqeberha" },
  { stage: "Super 7", date: "2027-11-10", home: "A3 (Pakistan)", away: "B3 (Sri Lanka)", groundSlug: "mangaung-oval-bloemfontein" },
  { stage: "Super 7", date: "2027-11-11", home: "A1 (India)", away: "AB4 (England)", groundSlug: "st-georges-park-gqeberha" },
  { stage: "Super 7", date: "2027-11-12", home: "B2 (South Africa)", away: "B1 (New Zealand)", groundSlug: "newlands-cape-town" },
  { stage: "Super 7", date: "2027-11-13", home: "A2 (Australia)", away: "A3 (Pakistan)", groundSlug: "mangaung-oval-bloemfontein" },
  { stage: "Super 7", date: "2027-11-14", home: "A1 (India)", away: "B3 (Sri Lanka)", groundSlug: "kingsmead-durban" },
  { stage: "Semi-final", date: "2027-11-17", home: "Semi-final 1", groundSlug: "newlands-cape-town" },
  { stage: "Semi-final", date: "2027-11-18", home: "Semi-final 2", groundSlug: "supersport-park-centurion" },
  { stage: "Final", date: "2027-11-21", home: "The Final", groundSlug: "wanderers-johannesburg" },
];

export function fixtureTitle(f: Fixture) {
  return f.away ? `${f.home} v ${f.away}` : f.home;
}

export function fixturesAt(groundSlug: string) {
  return fixtures.filter((f) => f.groundSlug === groundSlug);
}

export function groundSummary(groundSlug: string) {
  const fx = fixturesAt(groundSlug);
  const n = (st: Stage) => fx.filter((f) => f.stage === st).length;
  const bits = stages
    .filter((st) => n(st) > 0)
    .map((st) => {
      if (st === "Final") return "the Final";
      if (st === "Semi-final") return "a semi-final";
      return `${n(st)} ${st === "Group stage" ? "group" : st}`;
    });
  return `${fx.length} match${fx.length === 1 ? "" : "es"}: ${bits.join(", ")}`;
}

// Headline fixtures for the home page.
export const headlineFixtures = fixtures.filter(
  (f) => ["India v Australia", "India v Pakistan"].includes(fixtureTitle(f)) || f.stage === "Final"
);

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

// All three host countries are on UTC+2 all year (no daylight saving).
// Home-time differences for travelling fans, worked out for an example
// match start of 10:30 local on a given date (clocks change in some
// countries during the tournament).
export const fanTimeZones: { label: string; tz: string }[] = [
  { label: "India & Sri Lanka", tz: "Asia/Kolkata" },
  { label: "Pakistan", tz: "Asia/Karachi" },
  { label: "Bangladesh", tz: "Asia/Dhaka" },
  { label: "Afghanistan", tz: "Asia/Kabul" },
  { label: "UK & Ireland", tz: "Europe/London" },
  { label: "Netherlands", tz: "Europe/Amsterdam" },
  { label: "Dubai / UAE", tz: "Asia/Dubai" },
  { label: "Sydney & Melbourne", tz: "Australia/Sydney" },
  { label: "Perth", tz: "Australia/Perth" },
  { label: "New Zealand", tz: "Pacific/Auckland" },
  { label: "West Indies (Eastern Caribbean)", tz: "America/Port_of_Spain" },
  { label: "USA (New York)", tz: "America/New_York" },
];

export function timeIn(isoDate: string, localHHMM: string, tz: string) {
  // Host time is UTC+2.
  const d = new Date(`${isoDate}T${localHHMM}:00+02:00`);
  return d.toLocaleString("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", weekday: "short" });
}
