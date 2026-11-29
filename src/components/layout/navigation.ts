export interface NavLink {
  id: string;
  label: string;
  /** Latin product names render in the brand typeface. */
  latin?: boolean;
}

export const navLinks: readonly NavLink[] = [
  { id: 'standard', label: 'הסטנדרט' },
  { id: 'control', label: 'QWER Control', latin: true },
  { id: 'work', label: 'עבודות' },
];

export const sectionIds = navLinks.map((link) => link.id);
