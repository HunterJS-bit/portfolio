export const WORK_TYPES = [
  'Advisory',
  'Contract / consulting',
  'Engineering role',
  'Open-source collaboration',
  'Something else',
] as const;

export type WorkType = (typeof WORK_TYPES)[number];

export const WORK_OFFERS = [
  {
    title: 'Advisory',
    description:
      'Architecture reviews, technical due diligence, and scaling frontend or platform teams. Typically 1–2 hours a week.',
  },
  {
    title: 'Contract / consulting',
    description:
      'Hands-on delivery for a defined scope: design systems, performance work, or a cloud-native feature. 10–20 hours a week.',
  },
  {
    title: 'Engineering roles',
    description:
      'Senior or staff frontend / full-stack roles. Remote (CET) or hybrid in Serbia. Open to conversations, not actively looking.',
  },
  {
    title: 'Open-source & collaboration',
    description:
      'Joint projects, mentoring, writing, or exploring an idea. Always happy to compare notes.',
  },
] as const;
