// Big topic groups for the /blog filter chips (Dec 2026).
// Every post must set `group:` in its frontmatter to one of these keys
// (the content schema enforces it, so the build fails if it is missing).
// `category:` stays as the small, more specific tag shown on each card.
export const blogGroups = [
  { key: 'puppy', label: 'ลูกหมา & พื้นฐาน' },
  { key: 'training', label: 'ฝึก & แก้พฤติกรรม' },
  { key: 'method', label: 'แนวคิดเล่นไปฝึกไป' },
  { key: 'life', label: 'เข้าใจหมา & ใช้ชีวิตด้วยกัน' },
  { key: 'fitness', label: 'ฟิตเนส & ดูแลร่างกาย' },
  { key: 'health', label: 'สุขภาพ' },
] as const;

export type BlogGroupKey = (typeof blogGroups)[number]['key'];

export const blogGroupKeys = blogGroups.map((g) => g.key) as [
  BlogGroupKey,
  ...BlogGroupKey[],
];
