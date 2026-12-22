# Mohab Amr — Portfolio

A responsive Next.js portfolio for Mohab Amr, focused on selected product engineering work.

## Local preview

```bash
git clone https://github.com/mohabamroo/portfolio_next.git
cd portfolio_next
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To preview a PR branch:

```bash
git fetch origin
git checkout <branch-name>
npm ci
npm run dev
```

The local server supports hot reload. Use your browser's responsive mode to check 375px, 768px, 1024px and 1440px widths. Toggle the operating-system color scheme to preview light and dark themes.

## Validation

After starting the production build, run the UI smoke test:

```bash
npm run build
npm run start
# in another terminal:
npm run test:ui
```

The smoke test checks the main heading, navigation anchors, project-card count, expandable details, CV endpoint, and horizontal overflow at representative viewport sizes.

## Deploy on Vercel

The project declares Node.js `26.x` in `package.json` and `package-lock.json`. Vercel should use that version when deploying the project.
