# Vice City To-Dos

A simple React Hooks todo app with a GTA VI-inspired "Vice City" theme, based on the Introducing React Hooks video by Traversy Media.

## Features

- Starts with three seeded todos
- Add a todo with the Enter key or the **Add** button (empty input is ignored)
- **Complete** toggles a todo done or not done (strike-through, `aria-pressed`)
- **x** removes a todo
- Responsive layout: on narrow screens each row's buttons move below the text
- No persistence: the list lives in memory and resets on reload
- Bootstrap and the fonts load from CDNs, so a network connection is needed

## Tech stack

- [React 19](https://react.dev/) with hooks (`useState`)
- [TypeScript 7](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/) with `@vitejs/plugin-react`
- [Bootstrap 5.3](https://getbootstrap.com/) (CSS from jsDelivr, with an integrity hash) plus a custom Vice City theme
- [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue) and [Poppins](https://fonts.google.com/specimen/Poppins) from Google Fonts
- [Vitest 5](https://vitest.dev/), [Testing Library](https://testing-library.com/) and [jsdom](https://github.com/jsdom/jsdom)
- [oxlint](https://oxc.rs/docs/guide/usage/linter) with type-aware rules through `oxlint-tsgolint`

## Getting started

Requires Node.js `^22.22.2`, `^24.15.0` or `>=26` (the tightest range among the dependencies).

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Script              | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server on port 3000                    |
| `npm start`         | Alias for `npm run dev`                                   |
| `npm run build`     | Type-check with `tsc -b`, then build to `dist/`           |
| `npm run preview`   | Serve the production build locally                        |
| `npm test`          | Run Vitest in watch mode                                  |
| `npm run lint`      | Run oxlint (type-aware)                                   |
| `npm run typecheck` | Run `tsc -b` only                                         |

## Project structure

```
index.html              # entry HTML: Bootstrap and font links, <body class="app-body">
vite.config.ts          # Vite and Vitest config (port 3000, jsdom, globals)
tsconfig.json           # references tsconfig.app.json (src) and tsconfig.node.json (vite.config.ts)
.oxlintrc.json          # oxlint config
public/                 # favicon, logos, manifest
src/
  main.tsx              # mounts <App /> in StrictMode
  App.tsx               # Todo, TodoForm and App components
  App.css               # panel, row and button styles, mobile rules
  index.css             # global resets
  styles/
    gta-vi-theme.css    # Vice City theme (portable, don't edit)
  setupTests.ts         # loads jest-dom matchers for Vitest
  App.test.tsx          # component tests
```

`App` owns the todo list in state and passes the add, complete and remove handlers down to `TodoForm` and `Todo`. CSS loads in the order Bootstrap, then the theme, then the app styles.

## Testing

```bash
npm test                          # watch mode
npx vitest run                    # single run
npx vitest run -t "adds a todo"   # run tests matching a name
```

Vitest runs in jsdom with globals enabled, and `src/setupTests.ts` loads `@testing-library/jest-dom/vitest`. `src/App.test.tsx` has 4 tests:

- renders the seeded todos
- adds a todo and clears the input
- completes and removes a todo
- adds a todo with the Add button

## License

MIT, see [LICENSE](LICENSE).
