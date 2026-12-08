import type { Photo } from "@/data/worldCup2027";

// Hero photos (Wikimedia Commons, CC BY / CC BY-SA / public domain).
// Credit, licence link and changes are shown on the page as the licences require.
const ccBy4 = { name: "CC BY 4.0", url: "https://creativecommons.org/licenses/by/4.0/" };
const ccBy2 = { name: "CC BY 2.0", url: "https://creativecommons.org/licenses/by/2.0/" };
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
};
