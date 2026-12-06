# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A small Vite 8 + React 19 + TypeScript todo app with a GTA VI-style "Vice City" theme (Bootstrap 5 + custom CSS; tests with Vitest 5, linting with oxlint), based on Traversy Media's "Introducing React Hooks" video. No backend, router or state library.

## Commands

```bash
npm install
npm run dev                # dev server on localhost:3000 (`npm start` is an alias)
npm run build              # tsc -b (type check) then vite build, output in dist/
npm run typecheck          # tsc -b only
npm run preview            # serve the production build locally
npm test                   # Vitest watch mode
npx vitest run             # single non-watch run
npx vitest run -t "adds a todo"   # run one test by name
npm run lint               # oxlint, type-aware (oxlint-tsgolint, uses the tsconfigs)
```

## Architecture

`src/main.tsx` mounts `<App />` inside `StrictMode` with `createRoot` from `react-dom/client`. Everything else lives in `src/App.tsx`: three components (`Todo`, `TodoForm`, `App`). `App` owns the todo list as `useState<TodoItem[]>` (`TodoItem` is `{ text, isCompleted }`, seeded with three hardcoded items) and passes `addTodo`/`completeTodo`/`removeTodo` handlers down as props, referencing todos by array index. `TodoForm` keeps only its own input value in local state and submits via Enter or the Add button. State is in-memory only and resets on reload.

Tooling: `vite.config.ts` holds the Vite and Vitest config (jsdom, globals, `src/setupTests.ts` which loads `@testing-library/jest-dom/vitest`). `.oxlintrc.json` configures oxlint (`options.typeAware` plus `typescript/no-deprecated`, `no-floating-promises`, `no-misused-promises`, `await-thenable`). `tsconfig.json` only references `tsconfig.app.json` (src, strict, `vitest/globals` types) and `tsconfig.node.json` (`vite.config.ts`). `index.html` lives at the repo root; static assets are in `public/`. Tests are in `src/App.test.tsx` (Testing Library `screen` + `userEvent.setup()`).

Styling: `index.html` loads Bootstrap 5.3.9 (jsDelivr, with an SRI hash) and the Bebas Neue and Poppins fonts from Google Fonts, and sets `class="app-body"` on `<body>` (the theme needs it). CSS order must stay Bootstrap, then `src/styles/gta-vi-theme.css` (portable theme file, imported in `src/main.tsx`; don't edit it), then `src/index.css`, then `src/App.css` (panel, row, button and mobile rules). The completed state of a todo is the `is-active` class on the row and the Complete button plus `aria-pressed`, not an inline style, so tests assert on those because jsdom doesn't load CSS. Rows wrap under 576px, and buttons keep a 44px minimum height.

Gotchas:
- Todos are keyed and addressed by array index (`key={index}`). Keep this in mind when adding reordering/filtering.
