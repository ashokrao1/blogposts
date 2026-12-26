# Blogposts

A small React blog-posts listing app, originally built as a job interview assignment (Create React App, Redux + redux-saga). Kept as-is for reference, with security/dependency updates only — no redesign.

Layout note from the original: fixed 361px width with flexbox; the flex width can be changed to a percentage for a 4x2 grid.

## Live demo (GitHub Pages)

Demo URL after Pages is enabled: https://ashokrao1.github.io/blogposts/

A `gh-pages` branch is already prepared. To switch Pages on (one-time, repo owner):
Settings -> Pages -> Deploy from a branch -> `gh-pages` / `/ (root)` -> Save.
Settings link: https://github.com/ashokrao1/blogposts/settings/pages

## Run locally

```bash
npm install
npm start        # http://localhost:3000
npm test
npm run build    # production build in build/
```

## Security fixes (Dec 2026)

- React 16 -> 18.3, react-scripts 3.0.0 -> 5.0.1, node-sass -> sass, react-redux 9 / redux 5.
- Entry point updated to React 18 `createRoot`.
- Removed a `JavaScript:Void(0)` script URL.
- The old dependency tree that pulled in vulnerable Handlebars (CVE-2026-33937) is gone in the new lockfile.
- `homepage` set for GitHub Pages; built site pushed to the `gh-pages` branch.

## Limitations

- Old assignment code: dependencies and patterns are dated even after the update.
- `npm audit` could not be verified at fix time (registry policy blocked the audit endpoint).
- The `gh-pages` build omits `favicon.ico` (binary file could not be pushed via the API tool used).
