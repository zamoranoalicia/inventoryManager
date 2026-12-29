# Repository Guidelines

## Project Structure

The Vue 3 application starts in `src/main.ts`. Keep inventory features in
`src/modules/inventory/` and follow the existing layers.

- Put models such as `Product.ts` in `domain/models/`.
- Coordinate data access in `application/useInventory.ts` and keep API calls in
  `infrastructure/ProductRepository.ts`.
- Place pages and components in `presentation/` and inventory UI text in `labels.ts`.

Use `src/router/` for routes, `src/stores/` for Pinia stores, and `src/types/` for
shared types. Place imported assets in `src/assets/` and static files served unchanged in `public/`.

## Development and Build Commands

Use Node.js `^20.19.0 || >=22.12.0` and run `npm ci` from the repository root.

- `npm run dev` starts the Vite development server.
- `npm run type-check` checks Vue and TypeScript files with vue-tsc.
- `npm run build` runs type checking and the production build in parallel.
- `npm run preview` serves the built application from `dist/`.
- `npm run lint` runs Oxlint and ESLint with automatic fixes.
- `npm run format` formats `src/` with Prettier. Review changes before committing.

## Coding Style and Naming

Use two spaces, LF line endings, single quotes, no semicolons, and a 100-column print width.
Write Vue components with `<script setup lang="ts">`. Use PascalCase for components and models
(`ProductTable.vue`, `Product.ts`) and camelCase with a `use` prefix for composables.
Use `@/` for imports rooted at `src/`.

## Testing

Name tests `*.spec.ts`. Put Vitest tests in `src/__tests__/` or the module’s `__tests__/`
directory. Run `npm run test:unit -- --run` for a single pass with jsdom.
No minimum coverage threshold is configured. Add regression tests for bug fixes.

Place Playwright browser tests in `e2e/`. Run `npx playwright install` on first setup,
then `npm run test:e2e`. Playwright starts or reuses the local development server.

## Commits and Pull Requests

Follow the existing `[IM-###]: Summary` commit format, for example
`[IM-004]: Fix product grid filtering`. Link the issue in the pull request, summarize
the behavior change, list checks run, and include screenshots for visible UI changes.
