export interface NavLink {
  id: string;
  label: string;
  /** Latin product names render in the brand typeface. */
  latin?: boolean;
}

export const navLinks: readonly NavLink[] = [
  { id: 'advantage', label: 'היתרון שלנו' },
  { id: 'control', label: 'QWER Control', latin: true },
  { id: 'work', label: 'תיק עבודות' },
  { id: 'founder', label: 'מי עומד מאחורי קווריו' },
];

export const sectionIds = navLinks.map((link) => link.id);
