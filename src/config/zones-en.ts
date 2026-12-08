/*
 * English zone-page content (phase 2). One entry per focus zone; the template
 * at src/pages/en/dog-training-[zone].astro renders these. `th` matches the
 * Thai name in site.zones so paths pair up:
 *   Thai: /dog-training-<slug>   English: /en/dog-training-<slug>
 * Shared chrome (method, scope, CTAs) lives in the template; per-zone unique
 * content (hero, areas, local services, FAQ) lives here so pages aren't thin.
 */
export interface ZoneEnService {
  label: string;
  href: string;
}
export interface ZoneEnContent {
  slug: string;
  th: string;
  name: string;
  province: string;
  metaDesc: string;
  heroH1: string;
  heroSub: string;
  coverageIntro: string;
  areas: string[];
  services: ZoneEnService[];
  faqs: { q: string; a: string }[];
}

const S = 'https://sawasdeedog.com';
const COST_FAQ = {
  q: 'How much does it cost?',
  a: 'Quoted per case, since every dog and goal is different. Message us on LINE for a free consult and we’ll suggest where to start.',
};

export const zonesEnContent: ZoneEnContent[] = [
  {
    slug: 'dog-training-ramkhamhaeng',
    th: 'รามคำแหง',
    name: 'Ramkhamhaeng',
    province: 'Bangkok',
    metaDesc:
      'In-home dog trainer in Ramkhamhaeng, Hua Mak and Bang Kapi — force-free, games-based. Puppy foundations, manners and recall, taught where your dog lives. Free consult on LINE.',
    heroH1: 'In-home dog training in Ramkhamhaeng',
    heroSub:
      'Your games-based training partner, in your own home — no force, no fear. Covering Ramkhamhaeng, Hua Mak, Bang Kapi and Krungthep Kreetha.',
    coverageIntro: 'We travel to the Ramkhamhaeng corridor regularly, covering these connected areas:',
    areas: [
      'Ramkhamhaeng Rd (from the early sois out to Ratphatthana–Min Buri)',
      'Hua Mak · Ramkhamhaeng University 1–2',
      'Town in Town · Lat Phrao–Chok Chai 4 (Ramkhamhaeng side)',
      'Bang Kapi · The Mall Bang Kapi · Lam Sali',
      'Rama 9 · Krungthep Kreetha (adjacent)',
    ],
    services: [
      { label: 'Vets & animal hospitals (Bang Kapi–Ramkhamhaeng, incl. 24h)', href: `${S}/vet/bangkok/bang-kapi` },
      { label: 'Dog parks & runs (Bang Kapi)', href: `${S}/park/bangkok/bang-kapi` },
      { label: 'Grooming, dog cafés & more', href: S },
    ],
    faqs: [
      {
        q: 'Which parts of Ramkhamhaeng do you cover?',
        a: 'All along Ramkhamhaeng Rd — from Hua Mak and the university area out to Ratphatthana — plus Bang Kapi, Lam Sali and adjoining Krungthep Kreetha. Not sure if you’re in range? Send your location and we’ll check.',
      },
      {
        q: 'Why is in-home training better than a training school?',
        a: 'Dogs learn best where they actually live. Most issues — barking at people passing the house, leash-pulling, over-excitement with guests — happen at home, so in-home training fixes them right where they occur, with you taking part.',
      },
      COST_FAQ,
    ],
  },
  {
    slug: 'dog-training-krungthepkritha',
    th: 'กรุงเทพกรีฑา',
    name: 'Krungthep Kreetha',
    province: 'Bangkok',
    metaDesc:
      'In-home dog trainer around Krungthep Kreetha and Saphan Sung — force-free, games-based. Great for homes with yards. Puppy foundations, manners, recall. Free consult on LINE.',
    heroH1: 'In-home dog training in Krungthep Kreetha',
    heroSub:
      'Games-based training in your own home — no force, no fear. For homes and housing estates along Krungthep Kreetha, Saphan Sung and Prawet. We make the most of the space your dog already has.',
    coverageIntro: 'We travel around Krungthep Kreetha regularly, covering these connected areas:',
    areas: [
      'Krungthep Kreetha Rd · New Krungthep Kreetha',
      'Saphan Sung · Ratphatthana',
      'Housing estates around Krungthep Kreetha',
      'Prawet · Phatthanakan (adjacent)',
      'Srinakarin · On Nut (nearby)',
    ],
    services: [
      { label: 'Vets & animal hospitals (Saphan Sung)', href: `${S}/vet/bangkok/saphan-sung` },
      { label: 'Grooming (Saphan Sung, incl. a Krungthep Kreetha branch)', href: `${S}/grooming/bangkok/saphan-sung` },
      { label: 'Dog parks & pools (Saphan Sung)', href: `${S}/park/bangkok/saphan-sung` },
      { label: 'Dog cafés (Saphan Sung)', href: `${S}/cafe/bangkok/saphan-sung` },
    ],
    faqs: [
      {
        q: 'Which areas around Krungthep Kreetha do you cover?',
        a: 'All along Krungthep Kreetha Rd and New Krungthep Kreetha — Saphan Sung, Ratphatthana, the housing estates — out to Prawet and Phatthanakan. Not sure if you’re in range? Send your location or village name and we’ll check.',
      },
      {
        q: 'We already have a yard — do we still need a trainer?',
        a: 'Space is an advantage, but what your dog needs is the right way to learn. We train in your own space and teach you to keep the games going, making the most of the yard you already have.',
      },
      COST_FAQ,
    ],
  },
  {
    slug: 'dog-training-latkrabang',
    th: 'ลาดกระบัง',
    name: 'Lat Krabang',
    province: 'Bangkok',
    metaDesc:
      'In-home dog trainer in Lat Krabang, Romklao and around KMITL out to Suvarnabhumi — force-free, games-based. Puppy foundations, manners, recall. Free consult on LINE.',
    heroH1: 'In-home dog training in Lat Krabang',
    heroSub:
      'Games-based training in your own home — no force, no fear. Covering Lat Krabang, Romklao, KMITL and out to Suvarnabhumi, taught where your dog actually lives.',
    coverageIntro: 'We travel around Lat Krabang regularly, covering these connected areas:',
    areas: [
      'Lat Krabang Rd · Hua Takhe',
      'Romklao · Romklao Housing · On Nut–Lat Krabang',
      'KMITL (King Mongkut’s Institute of Technology Ladkrabang)',
      'Suvarnabhumi · Lat Krabang Industrial Estate',
      'Prawet · Saphan Sung (adjacent)',
    ],
    services: [
      { label: 'Grooming (Lat Krabang)', href: `${S}/grooming/bangkok/lat-krabang` },
      { label: 'Vets & animal hospitals (nearby Prawet)', href: `${S}/vet/bangkok/prawet` },
      { label: 'Dog parks, cafés & more', href: S },
    ],
    faqs: [
      {
        q: 'Which parts of Lat Krabang do you cover?',
        a: 'All across Lat Krabang — Hua Takhe, Romklao and Romklao Housing, On Nut–Lat Krabang, around KMITL, out to Suvarnabhumi and Prawet. Not sure if you’re in range? Send your location and we’ll check.',
      },
      {
        q: 'Why is in-home training better than a training school?',
        a: 'Dogs learn best where they actually live. Most issues — barking at people passing the house, leash-pulling, over-excitement with guests — happen at home, so in-home training fixes them right where they occur, with you taking part.',
      },
      COST_FAQ,
    ],
  },
  {
    slug: 'dog-training-rama9',
    th: 'พระราม 9',
    name: 'Rama 9',
    province: 'Bangkok',
    metaDesc:
      'In-home & in-condo dog trainer around Rama 9, Huai Khwang and Suan Luang — force-free, games-based. Manners, recall, calm in lifts & corridors. Free consult on LINE.',
    heroH1: 'In-home dog training in Rama 9',
    heroSub:
      'Games-based training in your own home or condo — no force, no fear. Around Rama 9, RCA, Huai Khwang and Suan Luang — we fix the real issues right where they happen.',
    coverageIntro: 'We travel along Rama 9 regularly, covering these connected areas:',
    areas: [
      'Rama 9 Rd · Rama 9 junction (MRT Rama 9)',
      'RCA · Fortune Town · Central Rama 9',
      'Huai Khwang · Din Daeng',
      'Rama 9–Phatthanakan · Suan Luang',
      'Rama 9–Srinakarin · Motorway (nearby)',
    ],
    services: [
      { label: 'Vets & animal hospitals (Suan Luang)', href: `${S}/vet/bangkok/suan-luang` },
      { label: 'Dog parks (Huai Khwang)', href: `${S}/park/bangkok/huai-khwang` },
      { label: 'Grooming (Huai Khwang)', href: `${S}/grooming/bangkok/huai-khwang` },
    ],
    faqs: [
      {
        q: 'Which areas around Rama 9 do you cover?',
        a: 'All along Rama 9 Rd — RCA, Fortune, Central Rama 9, Huai Khwang, Din Daeng — out to Rama 9–Phatthanakan and Suan Luang. Not sure if you’re in range? Send your location and we’ll check.',
      },
      {
        q: 'Is in-home / in-condo training better than a training school?',
        a: 'Dogs learn best where they live. Rama 9 is condo-heavy, and most issues — barking at passersby, over-excitement in lifts and shared corridors, pulling on the way down to walk — happen right there, so training on-site fixes them best.',
      },
      COST_FAQ,
    ],
  },
  {
    slug: 'dog-training-bangphli',
    th: 'บางพลี',
    name: 'Bang Phli',
    province: 'Samut Prakan',
    metaDesc:
      'In-home dog trainer in Bang Phli, Samut Prakan — Theparak, Racha Thewa, along Bangna–Trat. Force-free, games-based. Puppy foundations, manners, recall. Free consult on LINE.',
    heroH1: 'In-home dog training in Bang Phli',
    heroSub:
      'Games-based training in your own home — no force, no fear. A main service zone in Samut Prakan: Bang Phli, Theparak and Racha Thewa along Bangna–Trat, right next to Lat Krabang and the airport.',
    coverageIntro: 'Bang Phli is one of our main Samut Prakan service zones. We cover these connected areas:',
    areas: [
      'Bang Phli Yai · Bang Kaeo · Bang Pla',
      'Theparak · Bangna–Trat (km 10–23)',
      'Mega Bangna · Racha Thewa',
      'King Kaeo · Suvarnabhumi (adjacent)',
      'Bang Phli Industrial Estate · housing estates around Bang Phli',
    ],
    services: [
      { label: 'Dog parks & runs (Bang Phli)', href: `${S}/park/samut-prakan/bang-phli` },
      { label: 'Dog cafés (Bang Phli)', href: `${S}/cafe/samut-prakan/bang-phli` },
      { label: 'Vets & animal hospitals (nearby Mueang Samut Prakan, 24h)', href: `${S}/vet/samut-prakan/mueang-samut-prakan` },
      { label: 'Grooming & more', href: S },
    ],
    faqs: [
      {
        q: 'Which parts of Bang Phli do you cover?',
        a: 'All across Bang Phli District — Bang Phli Yai, Bang Kaeo, Theparak, the Bangna–Trat corridor, Mega Bangna, Racha Thewa — out to King Kaeo and Suvarnabhumi. Not sure if you’re in range? Send your location or village name and we’ll check.',
      },
      {
        q: 'I’m in Samut Prakan — can you reach me?',
        a: 'Yes — Bang Phli is one of our main service zones, right next to Lat Krabang and Suvarnabhumi Airport, so it’s easy to reach. Message us to set a time.',
      },
      COST_FAQ,
    ],
  },
  {
    slug: 'dog-training-suvarnabhumi',
    th: 'สุวรรณภูมิ',
    name: 'Suvarnabhumi',
    province: 'Samut Prakan',
    metaDesc:
      'In-home dog trainer near Suvarnabhumi Airport — Racha Thewa, King Kaeo, Bang Phli. Force-free, games-based, flexible timing for airport staff. Free consult on LINE.',
    heroH1: 'In-home dog training near Suvarnabhumi',
    heroSub:
      'Games-based training in your own home — no force, no fear. Around Suvarnabhumi Airport, Racha Thewa and King Kaeo — flexible timing for airport and airline staff, and for dogs that are often home alone.',
    coverageIntro: 'We cover the airport area and its connected neighbourhoods:',
    areas: [
      'Around Suvarnabhumi Airport · Racha Thewa',
      'King Kaeo · Bang Phli',
      'Bangna–Trat (Suvarnabhumi stretch)',
      'Airport-side Lat Krabang · On Nut–Lat Krabang (nearby)',
      'Housing estates around Suvarnabhumi',
    ],
    services: [
      { label: 'Dog parks & runs (Bang Phli)', href: `${S}/park/samut-prakan/bang-phli` },
      { label: 'Dog cafés (Bang Phli)', href: `${S}/cafe/samut-prakan/bang-phli` },
      { label: 'Vets & animal hospitals (nearby Mueang Samut Prakan, 24h)', href: `${S}/vet/samut-prakan/mueang-samut-prakan` },
      { label: 'Grooming & more', href: S },
    ],
    faqs: [
      {
        q: 'Which areas near Suvarnabhumi do you cover?',
        a: 'Around Suvarnabhumi Airport, Racha Thewa, King Kaeo, Bang Phli and the Bangna–Trat corridor, out to airport-side Lat Krabang. Not sure if you’re in range? Send your location or village name and we’ll check.',
      },
      {
        q: 'I work airline / irregular hours — how does in-home training help?',
        a: 'Lots of airport staff live here with irregular schedules and dogs that are often home alone. In-home training is flexible on timing, and we focus on helping your dog be relaxed on their own too.',
      },
      COST_FAQ,
    ],
  },
];
