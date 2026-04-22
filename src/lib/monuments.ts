/* ============================================================
   Devnagri — Monument Data
   Each entry represents a major Indian heritage site shown on
   the interactive Mapbox map and in the monument grid.
   ============================================================ */

export interface Monument {
  id: string;
  nameHindi: string;
  nameEnglish: string;
  lat: number;
  lng: number;
  state: string;
  region: "north" | "south" | "east" | "west";
  era: string;
  founded: string;
  description: string;
  bestTime: string;
  unesco: boolean;
}

const monuments: Monument[] = [
  {
    id: "taj-mahal",
    nameHindi: "ताज महल",
    nameEnglish: "Taj Mahal",
    lat: 27.1751,
    lng: 78.0421,
    state: "Uttar Pradesh",
    region: "north",
    era: "Mughal Era",
    founded: "1632 CE",
    description:
      "An ivory-white marble mausoleum commissioned by Mughal emperor Shah Jahan in memory of his beloved wife Mumtaz Mahal. Regarded as the finest example of Mughal architecture, it blends Indian, Persian, and Islamic styles into a masterpiece that draws over 8 million visitors every year.",
    bestTime: "October – March",
    unesco: true,
  },
  {
    id: "red-fort",
    nameHindi: "लाल क़िला",
    nameEnglish: "Red Fort",
    lat: 28.6562,
    lng: 77.241,
    state: "Delhi",
    region: "north",
    era: "Mughal Era",
    founded: "1639 CE",
    description:
      "The Red Fort served as the main residence of the Mughal Emperors for nearly 200 years. Built by Shah Jahan when he shifted his capital from Agra to Delhi, its massive red sandstone walls rise 33 metres above the city. Every Indian Independence Day, the Prime Minister hoists the national flag here.",
    bestTime: "October – March",
    unesco: true,
  },
  {
    id: "hampi",
    nameHindi: "हम्पी",
    nameEnglish: "Hampi",
    lat: 15.335,
    lng: 76.46,
    state: "Karnataka",
    region: "south",
    era: "Medieval",
    founded: "1336 CE",
    description:
      "Once the thriving capital of the Vijayanagara Empire, Hampi is a vast open-air museum of over 1,600 ruins stretching across a surreal boulder-strewn landscape. Its Vittala Temple complex, with the iconic stone chariot and musical pillars, stands as testimony to one of the greatest Hindu empires in Indian history.",
    bestTime: "October – February",
    unesco: true,
  },
  {
    id: "khajuraho",
    nameHindi: "खजुराहो",
    nameEnglish: "Khajuraho",
    lat: 24.8318,
    lng: 79.9199,
    state: "Madhya Pradesh",
    region: "north",
    era: "Medieval",
    founded: "950 CE",
    description:
      "Khajuraho's medieval Hindu and Jain temples are renowned for their nagara-style architecture and exquisite erotic sculptures. Built by the Chandela dynasty over 200 years, only 25 of the original 85 temples survive — each a masterclass in sculptural storytelling depicting the cycle of life.",
    bestTime: "October – March",
    unesco: true,
  },
  {
    id: "ajanta-caves",
    nameHindi: "अजंता गुफ़ाएँ",
    nameEnglish: "Ajanta Caves",
    lat: 20.5519,
    lng: 75.7033,
    state: "Maharashtra",
    region: "west",
    era: "Gupta Empire",
    founded: "2nd Century BCE",
    description:
      "Carved into a horseshoe-shaped cliff above the Waghur River, the 30 Buddhist cave temples of Ajanta contain some of the finest surviving examples of ancient Indian painting and sculpture. Abandoned and forgotten for over a millennium, they were rediscovered by a British officer in 1819.",
    bestTime: "November – March",
    unesco: true,
  },
  {
    id: "qutub-minar",
    nameHindi: "क़ुतुब मीनार",
    nameEnglish: "Qutub Minar",
    lat: 28.5245,
    lng: 77.1855,
    state: "Delhi",
    region: "north",
    era: "Medieval Sultanate",
    founded: "1199 CE",
    description:
      "Standing at 72.5 metres, the Qutub Minar is the tallest brick minaret in the world. Begun by Qutb-ud-din Aibak, the founder of the Delhi Sultanate, and completed by his successor Iltutmish, its five distinct storeys are adorned with intricate carvings and verses from the Quran.",
    bestTime: "October – March",
    unesco: true,
  },
  {
    id: "konark-sun-temple",
    nameHindi: "कोणार्क सूर्य मंदिर",
    nameEnglish: "Konark Sun Temple",
    lat: 19.8876,
    lng: 86.0945,
    state: "Odisha",
    region: "east",
    era: "Medieval",
    founded: "1250 CE",
    description:
      "Designed as a colossal chariot of Surya, the Sun God, with 24 elaborately carved stone wheels and seven galloping horses, the Konark temple is an architectural marvel of the Eastern Ganga dynasty. Its walls are covered in sculptural narratives depicting celestial musicians, mythical creatures, and daily life.",
    bestTime: "October – March",
    unesco: true,
  },
  {
    id: "gateway-of-india",
    nameHindi: "गेटवे ऑफ़ इंडिया",
    nameEnglish: "Gateway of India",
    lat: 18.922,
    lng: 72.8347,
    state: "Maharashtra",
    region: "west",
    era: "Colonial Period",
    founded: "1924 CE",
    description:
      "Built to commemorate the visit of King George V and Queen Mary in 1911, the Gateway of India overlooks the Arabian Sea from the tip of Apollo Bunder. Its Indo-Saracenic arch blends Hindu and Muslim architectural elements, and it famously served as the ceremonial exit point for the last British troops leaving India in 1948.",
    bestTime: "November – February",
    unesco: false,
  },
];

export default monuments;
