import type { Photo } from "@/data/worldCup2027";

// Hero photos (Wikimedia Commons, CC BY / CC BY-SA / public domain).
// Credit, licence link and changes are shown on the page as the licences require.
const ccBy4 = { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" };
const ccBy2 = { name: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" };
const ccBy3 = { name: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" };
const cc0 = { name: "CC0 (public domain)", url: "https://creativecommons.org/publicdomain/zero/1.0/" };
const ccBySa2 = { name: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" };
const ccBySa3 = { name: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" };
const ccBySa4 = { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" };

export const groundPhotos: Record<string, Photo> = {
  "newlands-cape-town": {
    src: "/photos/newlands-cape-town.webp",
    alt: "Newlands Cricket Ground with Table Mountain behind",
    credit: "Photo: EGilham / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Newlands_Cricket_Ground.jpg",
    license: ccBySa4,
    modified: "resized",
  },
  "wanderers-johannesburg": {
    src: "/photos/wanderers-johannesburg.webp",
    alt: "A full Wanderers Stadium during an SA20 match",
    credit: "Photo: TapticInfo / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Wanderers_Stadium_2024.jpg",
    license: ccBy4,
    modified: "resized",
  },
  "supersport-park-centurion": {
    src: "/photos/supersport-park-centurion.webp",
    alt: "Pretoria seen from the Union Buildings gardens",
    credit: "Photo: Ruby D-Brown / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Union_Buildings_Pretoria_01.jpg",
    license: ccBy4,
    modified: "resized",
  },
  "boland-park-paarl": { src: "/photos/boland-park-paarl.webp", alt: "Boland Park in Paarl with the mountains behind", credit: "Photo: Jshecket / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Boland_Park_Cricket_Ground.jpg", license: ccBy4, modified: "resized" },
  "kingsmead-durban": { src: "/photos/kingsmead-durban.webp", alt: "Panorama of a full Kingsmead under lights", credit: "Photo: Marc Forrest / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kingsmead_Panorama.JPG", license: ccBy2, modified: "resized" },
  "st-georges-park-gqeberha": { src: "/photos/st-georges-park-gqeberha.webp", alt: "Gqeberha City Hall on Market Square", credit: "Photo: Martinvl / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Port_Elizabeth_City_Hall,_front_facade.jpg", license: ccBySa4 },
  "harare-sports-club": { src: "/photos/harare-sports-club.webp", alt: "The Harare skyline seen from Chiremba Road", credit: "Photo: Itaisibanda / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:View_of_Harare_from_Chiremba_road.jpg", license: ccBySa4 },
  "mangaung-oval-bloemfontein": { src: "/photos/mangaung-oval-bloemfontein.webp", alt: "The main stand and dugouts at Mangaung Oval", credit: "Photo: Walmaul / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Mangaung_Oval_1.jpg", license: ccBySa4 },
  "buffalo-park-kugompo": { src: "/photos/buffalo-park-kugompo.webp", alt: "Looking over KuGompo City (East London) to the sea", credit: "Photo: South African Tourism / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:East_London,_Eastern_Cape,_South_Africa_(20323582049).jpg", license: ccBy2 },
  "namibia-cricket-ground-windhoek": { src: "/photos/namibia-cricket-ground-windhoek.webp", alt: "Christ Church (Christuskirche), Windhoek", credit: "Photo: Diego Delso / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Iglesia_de_Cristo,_Windhoek,_Namibia,_2018-08-04,_DD_02.jpg", license: ccBySa4 },
  "queens-sports-club-bulawayo": { src: "/photos/queens-sports-club-bulawayo.webp", alt: "Bulawayo City Hall and its gardens", credit: "Photo: Scott.wheeler / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bulawayo_City_Hall.jpg", license: ccBy3 },
  "victoria-falls": { src: "/photos/victoria-falls.webp", alt: "Victoria Falls from the Zimbabwe side", credit: "Photo: Bernard Gagnon / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Victoria_Falls,_Zimbabwe_01.jpg", license: ccBySa4 },
  "sawai-mansingh-jaipur": { src: "/photos/sawai-mansingh-jaipur.webp", alt: "Sawai Mansingh Stadium under lights", credit: "Photo: Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Sawai-Mansingh-Stadium-Jaipur.jpg", license: cc0 },
  "ekana-lucknow": { src: "/photos/ekana-lucknow.webp", alt: "Inside the Ekana Cricket Stadium, Lucknow", credit: "Photo: Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ekana_Cricket_Stadium,_Lucknow.jpg", license: ccBySa4 },
  "mullanpur-chandigarh": { src: "/photos/mullanpur-chandigarh.webp", alt: "Aerial view of the Maharaja Yadavindra Singh Stadium, Mullanpur", credit: "Photo: Drtyuo / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Maharaja_Yadavindra_Singh_International_Cricket_Stadium.png", license: ccBySa4, modified: "resized" },
  "rajiv-gandhi-hyderabad": { src: "/photos/rajiv-gandhi-hyderabad.webp", alt: "A packed Rajiv Gandhi Stadium under lights at IPL 2025", credit: "Photo: Naren.Ayinala / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Rajiv_Gandhi_International_Cricket_Stadium.jpg", license: ccBy4, position: "center 75%" },
  "wankhede-mumbai": { src: "/photos/wankhede-mumbai.webp", alt: "Wankhede Stadium during the 2011 World Cup final", credit: "Photo: G patkar / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Wankhede_Stadium.jpg", license: ccBySa3 },
  "chepauk-chennai": { src: "/photos/chepauk-chennai.webp", alt: "The stands of Chepauk seen from the road", credit: "Photo: Pinakpani / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:M._A._Chidambaram_Stadium_or_Chepauk_stadium_in_Chennai_07.jpg", license: ccBySa4 },
  "chinnaswamy-bengaluru": { src: "/photos/chinnaswamy-bengaluru.webp", alt: "A full Chinnaswamy Stadium during an IPL match", credit: "Photo: Ashwin Kumar / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Chinnaswamy_Stadium_MI_vs_RCB.jpg", license: ccBySa2 },
  "eden-gardens-kolkata": { src: "/photos/eden-gardens-kolkata.webp", alt: "Fans at Eden Gardens during a Test match", credit: "Photo: Marajozkee / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Eden_Garden_Stadium_Kolkata_MB01.jpg", license: ccBySa4 },
  "arun-jaitley-delhi": { src: "/photos/arun-jaitley-delhi.webp", alt: "Arun Jaitley Stadium during the 2023 World Cup", credit: "Photo: Paramgoel / Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Arun_Jaitley_Stadium_during_World_Cup_2023.jpg", license: ccBySa4 },
  "narendra-modi-ahmedabad": { src: "/photos/narendra-modi-ahmedabad.webp", alt: "The vast bowl of the Narendra Modi Stadium", credit: "Photo: Wikimedia Commons", sourceUrl: "https://commons.wikimedia.org/wiki/File:Narendra_Modi_Stadium_view_from_the_gallery.jpg", license: ccBySa4 },
};
