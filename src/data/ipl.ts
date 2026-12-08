// =====================================================
// T-CAZ — IPL (INDIAN PREMIER LEAGUE) TRAVEL GUIDE
// Franchises and main home grounds as of the 2026 season.
// The 2027 schedule is not out yet (usually released a few
// weeks before the season starts in late March). Some teams
// also play a few "second home" matches elsewhere — add those
// once the 2027 schedule is published.
// Travel tips: verified: false until checked locally.
// =====================================================
import type { Ground } from "@/data/worldCup2027";

export const ipl = {
  name: "Indian Premier League (IPL)",
  seasonLabel: "IPL 2027",
  usualWindow: "late March – late May",
  officialUrl: "https://www.iplt20.com",
};

export type IplTeam = { name: string; short: string; city: string; groundSlug: string };

export const iplTeams: IplTeam[] = [
  { name: "Mumbai Indians", short: "MI", city: "Mumbai", groundSlug: "wankhede-mumbai" },
  { name: "Chennai Super Kings", short: "CSK", city: "Chennai", groundSlug: "chepauk-chennai" },
  { name: "Royal Challengers Bengaluru", short: "RCB", city: "Bengaluru", groundSlug: "chinnaswamy-bengaluru" },
  { name: "Kolkata Knight Riders", short: "KKR", city: "Kolkata", groundSlug: "eden-gardens-kolkata" },
  { name: "Delhi Capitals", short: "DC", city: "Delhi", groundSlug: "arun-jaitley-delhi" },
  { name: "Gujarat Titans", short: "GT", city: "Ahmedabad", groundSlug: "narendra-modi-ahmedabad" },
  { name: "Sunrisers Hyderabad", short: "SRH", city: "Hyderabad", groundSlug: "rajiv-gandhi-hyderabad" },
  { name: "Rajasthan Royals", short: "RR", city: "Jaipur", groundSlug: "sawai-mansingh-jaipur" },
  { name: "Lucknow Super Giants", short: "LSG", city: "Lucknow", groundSlug: "ekana-lucknow" },
  { name: "Punjab Kings", short: "PBKS", city: "Mullanpur (Chandigarh)", groundSlug: "mullanpur-chandigarh" },
];

export function iplTeamAt(groundSlug: string) {
  return iplTeams.find((t) => t.groundSlug === groundSlug);
}

const indiaTime = "IST (UTC+5:30) · 3½ hours ahead of South Africa";
const rupee = "Money: Indian rupee. Cards and UPI work widely in cities; carry some cash for autos and small shops.";

export const iplGrounds: Ground[] = [
  {
    slug: "wankhede-mumbai",
    lat: 18.94,
    lng: 72.83,
    name: "Wankhede Stadium",
    city: "Mumbai",
    region: "Maharashtra",
    country: "India",
    timeNote: indiaTime,
    intro:
      "Home of the Mumbai Indians and the 2011 World Cup final, a few steps from Marine Drive in south Mumbai. Loud, hot and unforgettable.",
    atWorldCup: [],
    highlights: ["In Churchgate, south Mumbai, next to Marine Drive", "Hosted the 2011 World Cup final"],
    gettingThere: [
      "Local train to Churchgate station (Western line), then a short walk",
      "Taxis and app cabs (Uber, Ola) get stuck in match-day traffic — the train is often quicker",
      "Bags and items allowed are strictly limited: check the ticket rules before you go",
    ],
    stayAreas: [
      { area: "Churchgate & Marine Drive", why: "Walk to the ground; sea-front promenade" },
      { area: "Colaba", why: "Classic visitor base near the Gateway of India, cafés and bars" },
      { area: "Lower Parel", why: "Modern hotels, restaurants and nightlife, a short train ride away" },
      { area: "Bandra", why: "Lively suburb with bars and cafés, further from the ground" },
    ],
    eatDrinkAreas: [
      { area: "Colaba Causeway", why: "Busy street of cafés, bars and street food" },
      { area: "Kala Ghoda", why: "Art district with restaurants and galleries" },
      { area: "Lower Parel", why: "Restaurants and bars in the old mill compounds" },
    ],
    sights: [
      { name: "Gateway of India", why: "Mumbai's waterfront landmark" },
      { name: "Chhatrapati Shivaji Maharaj Terminus", why: "UNESCO-listed Victorian railway station" },
      { name: "Marine Drive", why: "The 'Queen's Necklace' — walk it at sunset" },
    ],
    dayTrips: [
      { name: "Elephanta Caves", why: "UNESCO-listed rock-cut temples, by ferry from the Gateway of India" },
      { name: "Lonavala", why: "Hill station in the Western Ghats, about 2–3 hours away" },
    ],
    airport: "Chhatrapati Shivaji Maharaj International (BOM). Allow 1–1.5 hours to south Mumbai in traffic.",
    goodToKnow: [rupee],
    verified: false,
  },
  {
    slug: "chepauk-chennai",
    lat: 13.06,
    lng: 80.28,
    name: "MA Chidambaram Stadium",
    nickname: "Chepauk",
    city: "Chennai",
    region: "Tamil Nadu",
    country: "India",
    timeNote: indiaTime,
    intro:
      "Chepauk, home of the Chennai Super Kings and a sea of yellow. One of India's oldest grounds, a short walk from Marina Beach.",
    atWorldCup: [],
    highlights: ["Near Marina Beach", "Famous for spin-friendly pitches and a knowledgeable crowd"],
    gettingThere: [
      "Chepauk station on the MRTS suburban line is right next to the ground",
      "App cabs (Uber, Ola) and autos work well; expect heavy traffic after the match",
    ],
    stayAreas: [
      { area: "Egmore & Mount Road (Anna Salai)", why: "Central, good for the ground and transport" },
      { area: "Nungambakkam & Alwarpet", why: "Upmarket areas with restaurants and bars" },
      { area: "T. Nagar", why: "Shopping district with many hotels" },
    ],
    eatDrinkAreas: [
      { area: "Mylapore", why: "Traditional South Indian food near the Kapaleeshwarar Temple" },
      { area: "Nungambakkam", why: "Restaurants, cafés and hotel bars" },
    ],
    sights: [
      { name: "Marina Beach", why: "One of the world's longest urban beaches" },
      { name: "Kapaleeshwarar Temple", why: "Colourful Dravidian temple in Mylapore" },
      { name: "Fort St George", why: "Colonial fort and museum" },
    ],
    dayTrips: [{ name: "Mahabalipuram", why: "UNESCO-listed shore temples, about 1.5 hours south" }],
    airport: "Chennai International (MAA), about 30–45 minutes from the centre.",
    goodToKnow: [rupee, "April and May are very hot and humid — drink plenty of water"],
    verified: false,
  },
  {
    slug: "chinnaswamy-bengaluru",
    lat: 12.98,
    lng: 77.6,
    name: "M. Chinnaswamy Stadium",
    city: "Bengaluru",
    region: "Karnataka",
    country: "India",
    timeNote: indiaTime,
    intro:
      "Home of Royal Challengers Bengaluru in the heart of India's tech capital, with a small boundary and huge scores. Bengaluru's mild climate is a relief in April and May.",
    atWorldCup: [],
    highlights: ["Central, next to Cubbon Park", "Check where RCB's 2027 home matches will be played before booking"],
    gettingThere: [
      "Metro to Cubbon Park station (Purple Line), then a short walk",
      "Road traffic is very heavy on match days — the metro is the best option",
    ],
    stayAreas: [
      { area: "MG Road & Church Street", why: "Walk to the ground; pubs and restaurants" },
      { area: "Indiranagar", why: "Bars, breweries and restaurants, on the metro" },
      { area: "Koramangala", why: "Lively area popular with younger travellers" },
    ],
    eatDrinkAreas: [
      { area: "Church Street", why: "Pubs, cafés and bookshops near the ground" },
      { area: "Indiranagar 100 Feet Road", why: "Bengaluru's craft-beer and restaurant strip" },
    ],
    sights: [
      { name: "Cubbon Park", why: "Big green park right next to the ground" },
      { name: "Lalbagh Botanical Garden", why: "Glasshouse and gardens in the south of the city" },
      { name: "Bangalore Palace", why: "Tudor-style palace with audio tours" },
    ],
    dayTrips: [
      { name: "Mysuru", why: "Mysore Palace, about 3 hours by train or road" },
      { name: "Nandi Hills", why: "Sunrise viewpoint about 1.5 hours north" },
    ],
    airport: "Kempegowda International (BLR), about 1–1.5 hours from the centre.",
    goodToKnow: [rupee],
    verified: false,
  },
  {
    slug: "eden-gardens-kolkata",
    lat: 22.56,
    lng: 88.34,
    name: "Eden Gardens",
    city: "Kolkata",
    region: "West Bengal",
    country: "India",
    timeNote: indiaTime,
    intro:
      "Cricket's great amphitheatre and home of the Kolkata Knight Riders. A full Eden Gardens is one of the loudest crowds in world sport.",
    atWorldCup: [],
    highlights: ["One of the world's largest cricket grounds", "In central Kolkata near the Hooghly river"],
    gettingThere: [
      "Metro to Esplanade, then a 15–20 minute walk",
      "Eden Gardens station on the circular rail line is close to the ground",
      "App cabs and yellow taxis — expect road closures on match days",
    ],
    stayAreas: [
      { area: "Park Street", why: "Kolkata's restaurant and nightlife street, close to the ground" },
      { area: "Esplanade & Chowringhee", why: "Central, near the metro and the Maidan" },
      { area: "Salt Lake & New Town", why: "Modern hotels, closer to the airport" },
    ],
    eatDrinkAreas: [
      { area: "Park Street", why: "Historic restaurants, bars and live music" },
      { area: "New Market area", why: "Street food and Kolkata classics like kathi rolls" },
    ],
    sights: [
      { name: "Victoria Memorial", why: "Marble monument and museum in its own gardens" },
      { name: "Howrah Bridge", why: "Iconic bridge — see it with the flower market beneath" },
      { name: "Kumartuli", why: "Potters' quarter where festival idols are made" },
    ],
    dayTrips: [{ name: "The Sundarbans", why: "Mangrove forest and tiger reserve — plan an overnight trip" }],
    airport: "Netaji Subhas Chandra Bose International (CCU), about 45–60 minutes from the centre.",
    goodToKnow: [rupee],
    verified: false,
  },
  {
    slug: "arun-jaitley-delhi",
    lat: 28.64,
    lng: 77.24,
    name: "Arun Jaitley Stadium",
    nickname: "Feroz Shah Kotla",
    city: "Delhi",
    region: "Delhi",
    country: "India",
    timeNote: indiaTime,
    intro:
      "Home of the Delhi Capitals, on the edge of Old Delhi — and the gateway to the Taj Mahal.",
    atWorldCup: [],
    highlights: ["Formerly the Feroz Shah Kotla", "Between Old Delhi and New Delhi"],
    gettingThere: [
      "Metro to Delhi Gate (Violet Line), then a short walk",
      "Metro is far quicker than road on match days",
    ],
    stayAreas: [
      { area: "Connaught Place", why: "Central, on the metro, restaurants and bars" },
      { area: "Aerocity", why: "International hotels next to the airport, on the Airport Express metro" },
      { area: "South Delhi (Hauz Khas, Saket)", why: "Cafés, bars and boutique stays" },
    ],
    eatDrinkAreas: [
      { area: "Chandni Chowk", why: "Old Delhi's legendary street food" },
      { area: "Connaught Place", why: "Bars and restaurants in the colonnades" },
      { area: "Hauz Khas Village", why: "Bars and restaurants by an old reservoir" },
    ],
    sights: [
      { name: "Red Fort & Jama Masjid", why: "Mughal Delhi, close to the ground" },
      { name: "Humayun's Tomb", why: "UNESCO-listed garden tomb" },
      { name: "Qutub Minar", why: "UNESCO-listed tower in south Delhi" },
    ],
    dayTrips: [{ name: "Agra & the Taj Mahal", why: "About 2 hours by fast train — go early (closed on Fridays)" }],
    airport: "Indira Gandhi International (DEL). The Airport Express metro runs to central Delhi.",
    goodToKnow: [rupee, "Delhi is very hot in April and May — often over 40°C"],
    verified: false,
  },
  {
    slug: "narendra-modi-ahmedabad",
    lat: 23.09,
    lng: 72.6,
    name: "Narendra Modi Stadium",
    city: "Ahmedabad",
    region: "Gujarat",
    country: "India",
    timeNote: indiaTime,
    intro:
      "The world's biggest cricket stadium and home of the Gujarat Titans. Ahmedabad's old city is a UNESCO World Heritage City.",
    atWorldCup: [],
    highlights: ["Largest cricket stadium in the world", "In Motera, north of the city centre"],
    gettingThere: [
      "Ahmedabad Metro to Motera Stadium station, then a short walk",
      "App cabs and autos — leave plenty of time with crowds of 100,000+",
    ],
    stayAreas: [
      { area: "SG Highway", why: "Modern hotels and restaurants" },
      { area: "Ashram Road & Riverfront", why: "Central, near the Sabarmati Riverfront" },
    ],
    eatDrinkAreas: [
      { area: "Manek Chowk", why: "Night food market in the old city" },
      { area: "SG Highway & Prahlad Nagar", why: "Restaurants and cafés" },
    ],
    sights: [
      { name: "Sabarmati Ashram", why: "Gandhi's home, on the river" },
      { name: "Old city heritage walk", why: "Pols, carved wooden houses and mosques — UNESCO-listed" },
      { name: "Adalaj stepwell", why: "Beautifully carved stepwell north of the city" },
    ],
    dayTrips: [{ name: "Statue of Unity", why: "The world's tallest statue, about 3–4 hours by road" }],
    airport: "Sardar Vallabhbhai Patel International (AMD), about 20–30 minutes from the stadium.",
    goodToKnow: [
      "Gujarat is a 'dry' state: alcohol is only available to visitors with a permit, at licensed hotel shops",
      rupee,
    ],
    verified: false,
  },
  {
    slug: "rajiv-gandhi-hyderabad",
    lat: 17.41,
    lng: 78.55,
    name: "Rajiv Gandhi International Cricket Stadium",
    city: "Hyderabad",
    region: "Telangana",
    country: "India",
    timeNote: indiaTime,
    intro: "Home of the Sunrisers Hyderabad, in the city of biryani, pearls and the Charminar.",
    atWorldCup: [],
    highlights: ["In Uppal, east Hyderabad"],
    gettingThere: [
      "Hyderabad Metro (Blue Line) to Stadium station, next to the ground",
      "App cabs and autos — roads around Uppal get congested on match days",
    ],
    stayAreas: [
      { area: "Banjara Hills & Jubilee Hills", why: "Upmarket hotels, restaurants and bars" },
      { area: "HITEC City", why: "Business hotels in the west; longer trip to the ground" },
      { area: "Begumpet & Secunderabad", why: "Central, on the metro" },
    ],
    eatDrinkAreas: [
      { area: "Banjara Hills & Jubilee Hills", why: "Restaurants, bars and breweries" },
      { area: "Old City", why: "Hyderabadi biryani and haleem near the Charminar" },
    ],
    sights: [
      { name: "Charminar", why: "16th-century monument in the old city bazaar" },
      { name: "Golconda Fort", why: "Hilltop fort with sound-and-light show" },
      { name: "Chowmahalla Palace", why: "Palace of the Nizams" },
    ],
    dayTrips: [{ name: "Ramoji Film City", why: "Huge film studio and theme park, about an hour away" }],
    airport: "Rajiv Gandhi International (HYD), about 45–60 minutes from Uppal.",
    goodToKnow: [rupee],
    verified: false,
  },
  {
    slug: "sawai-mansingh-jaipur",
    lat: 26.89,
    lng: 75.8,
    name: "Sawai Mansingh Stadium",
    city: "Jaipur",
    region: "Rajasthan",
    country: "India",
    timeNote: indiaTime,
    intro:
      "Home of the Rajasthan Royals in the Pink City — forts, palaces and bazaars between matches.",
    atWorldCup: [],
    highlights: ["Central Jaipur, close to the old city", "Rajasthan Royals have also played some home matches in Guwahati — check the 2027 schedule"],
    gettingThere: ["App cabs and autos from central hotels — short trips but busy roads on match days"],
    stayAreas: [
      { area: "C-Scheme", why: "Central, close to the stadium, restaurants and cafés" },
      { area: "Near the old city", why: "Heritage havelis and hotels near the bazaars" },
    ],
    eatDrinkAreas: [
      { area: "C-Scheme", why: "Restaurants, cafés and bars" },
      { area: "Old city bazaars", why: "Rajasthani street food and sweet shops" },
    ],
    sights: [
      { name: "Amber Fort", why: "Hilltop fort-palace outside the city" },
      { name: "Hawa Mahal", why: "The 'Palace of Winds' in the old city" },
      { name: "City Palace & Jantar Mantar", why: "Royal palace and UNESCO-listed observatory" },
    ],
    dayTrips: [{ name: "Ranthambore", why: "Tiger reserve about 3 hours away — plan an overnight stay" }],
    airport: "Jaipur International (JAI), about 30 minutes from the centre.",
    goodToKnow: [rupee, "April and May are extremely hot — sightsee early morning"],
    verified: false,
  },
  {
    slug: "ekana-lucknow",
    lat: 26.81,
    lng: 81.02,
    name: "Ekana Cricket Stadium",
    city: "Lucknow",
    region: "Uttar Pradesh",
    country: "India",
    timeNote: indiaTime,
    intro: "Home of the Lucknow Super Giants — and of Awadhi kebabs and Mughal-era monuments.",
    atWorldCup: [],
    highlights: ["Modern stadium on the south-eastern edge of the city"],
    gettingThere: ["App cabs are the easiest option — the stadium is outside the centre; allow time for traffic"],
    stayAreas: [
      { area: "Gomti Nagar", why: "Modern hotels and restaurants, closest area to the stadium" },
      { area: "Hazratganj", why: "Central shopping district with hotels" },
    ],
    eatDrinkAreas: [
      { area: "Aminabad & Chowk", why: "Famous kebab and biryani shops" },
      { area: "Hazratganj", why: "Restaurants and cafés" },
    ],
    sights: [
      { name: "Bara Imambara", why: "Huge 18th-century complex with a maze" },
      { name: "Rumi Darwaza", why: "Grand gateway in the old city" },
    ],
    dayTrips: [{ name: "Varanasi", why: "India's holy city on the Ganges — fly or take the train; stay overnight" }],
    airport: "Chaudhary Charan Singh International (LKO), about 30 minutes from the stadium.",
    goodToKnow: [rupee],
    verified: false,
  },
  {
    slug: "mullanpur-chandigarh",
    lat: 30.79,
    lng: 76.7,
    name: "Maharaja Yadavindra Singh International Cricket Stadium",
    city: "Mullanpur",
    cityNote: "New Chandigarh",
    region: "Punjab",
    country: "India",
    timeNote: indiaTime,
    intro:
      "Punjab Kings' new home in New Chandigarh, near the planned city of Chandigarh and the foothills of the Himalaya.",
    atWorldCup: [],
    highlights: ["New stadium outside Chandigarh", "Punjab Kings have also played some matches in Dharamsala — check the 2027 schedule"],
    gettingThere: ["App cab or taxi from Chandigarh — allow 40 minutes or more on match days"],
    stayAreas: [
      { area: "Chandigarh city sectors", why: "Hotels, restaurants and the easiest base" },
      { area: "Zirakpur & Mohali", why: "More hotels near the airport" },
    ],
    eatDrinkAreas: [{ area: "Sector 17 & Sector 26, Chandigarh", why: "Restaurants, bars and Punjabi food" }],
    sights: [
      { name: "Rock Garden", why: "Sculpture garden made from recycled materials" },
      { name: "Sukhna Lake", why: "Lakeside promenade below the hills" },
      { name: "Capitol Complex", why: "Le Corbusier's UNESCO-listed buildings" },
    ],
    dayTrips: [{ name: "Kasauli & Shimla", why: "Himalayan hill stations — cooler air, 1.5–4 hours by road" }],
    airport: "Chandigarh International (IXC), about 45–60 minutes from the stadium.",
    goodToKnow: [rupee],
    verified: false,
  },
];
