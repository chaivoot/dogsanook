/*
 * dogsanook.com - central site config
 * ------------------------------------------------------------------
 * All NAP / contact / social / pricing data lives here so it stays
 * consistent across the page, the SEO metadata and the JSON-LD schema
 * (CLAUDE.md §6 "NAP consistency"). Fill the TODO fields with real data
 * before launch - they are the CLAUDE.md §10 open items.
 */

export const site = {
  name: 'หมาสนุก',
  nameEn: 'dogsanook',
  domain: 'https://dogsanook.com',

  // Google Analytics 4 - loaded cookieless (client_storage:'none') and only on
  // the live domain, so the "no cookies" privacy policy stays true and no
  // consent banner is needed. See BaseLayout.
  gaId: 'G-PLER0SERS5',

  // Positioning (CLAUDE.md §3): game-based is the core, recall is a result.
  tagline: 'เล่นไปฝึกไป · ไม่ดุ ไม่บังคับ',
  method: 'สอนผ่านการเล่น + ให้หมาได้เลือกเอง ไม่ดุ ไม่บังคับ',

  // Teacher (name as written in the approved mockup).
  teacher: 'วุฒิ',
  // Full name as printed on the credentials below - used as Person alternateName
  // in schema so the author entity matches the verifiable certificates.
  teacherNameEn: 'Chaivoot Patipakorn',

  // Verifiable dog-related credentials (E-E-A-T). Rendered as text badges that
  // link to the official verification page - we do NOT host the certificate
  // images ourselves. The Susan Garrett line is text-only per CLAUDE.md §8:
  // reference her course by attribution, never her program name / logo / slogan
  // ("Recallers", "Every day is game day"), and never link her certificate.
  credentials: [
    {
      name: 'Pet Nutrition Coach Certification',
      issuer: 'NAVC · North American Veterinary Community',
      note: 'โภชนาการสัตว์เลี้ยง · 8 ชม. RACE-approved CE',
      year: '2026',
      url: 'https://certificates.navc.com/6970a13d-abb7-4722-a24d-dde27a496514#acc.bjiH7L2K',
    },
    {
      name: 'เข้าใจพฤติกรรมสุนัขและการจัดการปัญหาในเบื้องต้น',
      issuer: 'มหาวิทยาลัยมหิดล · Mahidol Channel Academy (MCA)',
      note: 'พฤติกรรมสุนัขและการจัดการปัญหาเบื้องต้น',
      year: '2026',
      url: 'https://channel.mahidol.ac.th/storage/mca/certificate/27/27-1778666109-certificate_mca.png',
    },
    {
      name: 'หน่วยกิตต่อเนื่อง (CEU) 25 หน่วย · รับรองโดย IAABC',
      issuer: 'IAABC · จากการเรียนคอร์สของ Susan Garrett',
      note: 'การฝึกเชิงบวกแนว game-based / ให้หมาได้เลือกเอง',
      year: '2026',
      url: null as string | null,
    },
  ],

  // Service area - mainly Bangkok east/south-east + บางพลี (สมุทรปราการ, ติดลาดกระบัง).
  // Primary focus zones first (กรุงเทพกรีฑา · รามคำแหง), then also-served zones.
  // Order kept consistent everywhere.
  zones: ['กรุงเทพกรีฑา', 'รามคำแหง', 'พระราม 9', 'ลาดกระบัง', 'บางพลี', 'สุวรรณภูมิ'],
  zonesNearby: ['บางกะปิ', 'ศรีนครินทร์', 'มีนบุรี'],
  city: 'กรุงเทพฯ',
  // Province override per zone (default = city กรุงเทพฯ). บางพลี + สุวรรณภูมิ are in
  // สมุทรปราการ (สุวรรณภูมิ = landmark/ย่านในบางพลี), so must not be labelled "กรุงเทพฯ".
  zoneProvince: {
    'บางพลี': 'สมุทรปราการ',
    'สุวรรณภูมิ': 'สมุทรปราการ',
  } as Record<string, string>,

  // Zones that have a dedicated landing page → path. Zones not listed here
  // render as plain text (no link) in the footer / service-area section until
  // their page exists. Add a slug when a new zone page ships.
  zonePages: {
    'กรุงเทพกรีฑา': '/dog-training-krungthepkritha',
    'รามคำแหง': '/dog-training-ramkhamhaeng',
    'ลาดกระบัง': '/dog-training-latkrabang',
    'พระราม 9': '/dog-training-rama9',
    'บางพลี': '/dog-training-bangphli',
    'สุวรรณภูมิ': '/dog-training-suvarnabhumi',
  } as Record<string, string>,

  // LINE Official Account = @dogsanook. Add-friend deep link.
  lineOaId: '@dogsanook',
  lineUrl: 'https://line.me/R/ti/p/@dogsanook',

  // Phone - for people who'd rather call than add LINE.
  phone: '081-949-6389', // display form
  phoneTel: '+66819496389', // tel: link (E.164)

  // Google Business Profile deep links (from GBP "Get more reviews").
  // Badge rating/count are shown visually only (NOT in JSON-LD aggregateRating -
  // Google discourages self-serving markup of off-site reviews). Bump as reviews grow.
  gbpReviewUrl: 'https://g.page/r/Cc_pXfnF9IDfEBM/review', // opens the write-a-review dialog
  gbpUrl: 'https://g.page/r/Cc_pXfnF9IDfEBM', // profile (read reviews)
  reviewRating: '5.0',
  reviewCount: 35,

  // Public business address (JSON-LD PostalAddress). Must match the Google
  // Business Profile address character for character (NAP consistency) - copied
  // from GBP > Business information > Location, Dec 2026. Edit both together.
  address: {
    streetAddress: '99/239 BaanKlangmuang Soi.Kanchanapisek 23, Tubchang',
    addressLocality: 'Sapansoong',
    addressRegion: 'Bangkok',
    postalCode: '10250',
    addressCountry: 'TH',
  },

  // Hero recall clip - metadata for VideoObject schema (helps Google index
  // the video + become eligible for a video thumbnail in search results).
  heroVideo: {
    url: '/uploads/dogsanook-recall-dog-training-bangkok.mp4',
    poster: '/uploads/PXL_20251214_144515964.jpg',
    name: 'โมเมนต์ recall จริง - มอมแมมวิ่งเข้าหา (เล่นไปฝึกไป)',
    description:
      'คลิปฝึกจริงสไตล์เล่นไปฝึกไป - มอมแมม (เชลตี้) เรียกแล้ววิ่งเข้าหา โดยครูฝึกสุนัขถึงบ้าน หมาสนุก กรุงเทพฯ',
    uploadDate: '2026-07-10T19:36:00+07:00', // จริง = วันที่คลิปขึ้นเว็บครั้งแรก · ISO 8601 + timezone (Google ต้องการ)
    duration: 'PT22S',
  },

  // Business hours: open 11:00–19:00, closed Wed & Sat.
  hours: 'เปิด 11:00–19:00 · หยุดพุธ และ เสาร์',
  hoursEn: 'Open 11:00–19:00 · closed Wed & Sat',
  hoursSpec: {
    days: ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Sunday'],
    opens: '11:00',
    closes: '19:00',
  },

  // Socials - handles from CLAUDE.md §5. TODO(owner): confirm exact URLs.
  social: {
    tiktok: 'https://www.tiktok.com/@dogsanook',
    youtube: 'https://www.youtube.com/@dogsanook',
    instagram: 'https://www.instagram.com/dogsanook',
    facebook: 'https://www.facebook.com/dogsanook',
  },

  // Pricing (CLAUDE.md §5): consult-first. No numbers shown on-site for now -
  // the first session and the course are both quoted per-case via LINE. A
  // premium relaunch (session 5,000 / 4-session course 17,500) is planned for
  // next year, tied to the CCPDT certification; publish prices then, not before.
} as const;

// SEO strings - based on CLAUDE.md §6, tuned to also carry the higher-volume
// head terms "ฝึกสุนัข" / "ฝึกหมา" (paired with location for local intent).
export const seo = {
  title: 'รับฝึกสุนัขที่บ้าน กรุงเทพฯ | ครูฝึกสุนัข หมาสนุก',
  description:
    'ครูฝึกสุนัขถึงบ้าน โซนกรุงเทพกรีฑา รามคำแหง - ฝึกหมาตามหลักวิทยาศาสตร์ ผ่านการเล่น ไม่ดุ ไม่บังคับ สอนน้องเรียกแล้วมา ปูพื้นฐานลูกหมา ปรึกษาฟรีทาง LINE',
  keywords: [
    'ฝึกสุนัข',
    'ฝึกหมา',
    'ฝึกหมาตามหลักวิทยาศาสตร์',
    'ฝึกสุนัขถึงบ้าน กรุงเทพ',
    'ฝึกหมาถึงบ้าน',
    'ฝึกหมา กรุงเทพ',
    'ครูฝึกสุนัขถึงบ้าน',
    'ฝึกหมาเชิงบวก',
    'ฝึกสุนัขเชิงบวก',
    'สอนหมาเรียกแล้วมา',
    'ฝึกลูกสุนัข',
    'ฝึกสุนัข รามคำแหง',
    'ฝึกสุนัข ลาดกระบัง',
    'ฝึกสุนัข บางพลี',
    'ฝึกสุนัข สุวรรณภูมิ',
  ],
  // Social share image (LINE/FB). A landscape trainer+dog photo shares better
  // than the square logo - real person + dog, crops cleanly to ~1.91:1.
  ogImage: '/uploads/1745999842474.jpg',
} as const;
