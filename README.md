# Elite Expertise web

Next.js 15 (App Router) · TypeScript · Tailwind v4 · Framer Motion · next-intl (en, bn)

    npm install
    npm run dev       # http://localhost:3000  (and /bn)
    npm run typecheck

## Structure
- `src/app/[locale]`: routes, one segment per language
- `src/components/ui`: Button, Container, SectionHeading, Reveal, Marquee, Wordmark
- `src/components/layout`: navbar, footer
- `src/components/sections`: one component per admin-managed section
- `src/content`: mock section JSON until the .NET API exists
- `src/types/content.ts`: the content contract shared with the API
- `src/messages`: fixed interface text (menus, buttons); page content comes from sections

## Adding a section type
1. Define its content and `XSectionData` in `src/types/sections.ts` and add it to the `Section` union.
2. Build `src/components/sections/XSection.tsx` taking `{ content }`.
3. Register it in `src/components/sections/registry.tsx` (the build fails until you do).

Pages come from `getPage()` in `src/lib/api/pages.ts`; the home page renders `SectionRenderer` over that list.
