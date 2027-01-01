# React Pages

This directory contains React “page” components for the routes that are code. A page of text and sections is page data instead (`src/page-data/`, drawn by `src/layouts/DataPage.astro`); use a React page for what page data has no section for, such as lists a reader filters.

Each Astro route (`src/pages/**/*.astro`) should be a thin wrapper that loads data on the server and renders a single React page component from this folder inside the shared `BaseLayout`.

Goal:
- Standardize on React for page-level UI.
- Keep Astro for routing, SSG, content collections, and `<head>`/SEO.
- Maintain Astro’s performance by defaulting to SSR-only React and hydrating only where needed.

## Why a separate folder?

- Clarifies the boundary: `.astro` files handle routing and server-side data loading; React files render UI.
- Encourages consistent patterns for props, layout, and hydration.
- Keeps `src/components` focused on reusable UI primitives and sections, while `src/react-pages` hosts the page-level containers.

## Usage pattern

1) The `.astro` route:
   - Imports server-side collection queries from `@/utils/collections`.
   - Imports a React page component from `src/react-pages`.
   - Wraps the page in `BaseLayout` (React layout) and passes props.

2) The React page component:
   - Pure server-rendered React by default (no client hydration).
   - Receives its data via props (typed).
   - Uses shared React UI components from `src/components`.

## Conventions

- One React page component per route.
  - Directory: `src/react-pages/<route>/YourPage.tsx`
  - Default export should be the page component.
  - Co-locate page-specific child components under the same folder if they are not reused elsewhere.

- Props and typing:
  - Define a `Props` interface next to the page.
  - Keep props serializable (no functions or non-serializable instances).
  - Derive your types from `astro:content` or local types where applicable.

- Data fetching:
  - Do NOT fetch data in the React page component.
  - Fetch in the `.astro` route using `@/utils/collections`, then pass as props.

- Hydration policy:
  - React page components are SSR-only by default (no hydration).
  - Use Astro “islands” (small wrapper .astro components) or client directives only for interactive leaf components:
    - Prefer `client:visible` or `client:idle`.
    - Avoid `client:load` unless necessary.

- Layout:
  - Use `BaseLayout` from `src/layouts/BaseLayout.tsx`.
  - Route decides what to pass for header/footer/theme/skip link (they can be Astro or React components).
  - Keep `noPaddingTop` and other layout flags in the route for clarity.

- Styling:
  - Tailwind v4 utility classes are preferred, matching the existing codebase.

## Do / Don’t

- Do:
  - Keep React pages pure and deterministic (render-only).
  - Keep interaction localized to small components that explicitly opt into hydration.
  - Share UI primitives via `src/components/**`.

- Don’t:
  - Fetch data inside React pages.
  - Hydrate the entire page when only a small part is interactive.
  - Introduce new heavy dependencies unless justified.

## Testing and performance

- Prefer simple unit tests for page-level logic (if any) and visual checks via Storybook or per-route screenshots.
- Track bundle sizes and Lighthouse metrics in CI.
- Review hydration boundaries during PRs to avoid unnecessary client JS.

## Migration notes

- During migration, both `.astro` and React versions of layout/components may exist temporarily.
- Replace `.astro` UI components with React equivalents incrementally.
- Keep the Astro route small and focused: imports, data loading, single React render.

## Checklist for new pages

- [ ] Create `src/react-pages/<route>/YourPage.tsx` with typed props.
- [ ] Add a `.astro` route (or update existing) that:
  - [ ] Loads data via `@/utils/collections`.
  - [ ] Renders `<BaseLayout>` and your page component.
  - [ ] Avoids hydration unless needed for an interactive element.
- [ ] Confirm Lighthouse and bundle size remain within budgets.
- [ ] Add tests or visual checks if the page is complex.
