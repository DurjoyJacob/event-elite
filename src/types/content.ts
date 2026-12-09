/** Every editable string is stored per locale so the admin can manage English and Bangla side by side. */
export type Locale = "en" | "bn";
export type LocalizedText = Record<Locale, string>;

export type Pillar = "corporate" | "social" | "public";

/** Shape of one row of PageSection, as the .NET API will return it. `content` is the section's own JSON. */
export interface SectionBase<TType extends string, TContent> {
  id: string;
  type: TType;
  sortOrder: number;
  isVisible: boolean;
  content: TContent;
}
