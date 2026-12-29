# THE USELESS LAB™

Solving problems nobody has. React, TypeScript, Tailwind CSS, Framer Motion, Lucide.

## Run
    npm install
    npm run dev        # local development
    npm run build      # type-check and build one self-contained dist/index.html
    npm test           # browser tests against the build (needs `npx playwright install chromium`)

Deploy by putting `dist/index.html` on any static host. It also opens straight from disk.

## Layout
    src/lib          routing (#name), achievements, storage, randomness, experiment list
    src/data         facts and achievements
    src/components   navigation, footer, cursor, surprise button, experiment shell, SVG art
    src/home         hero and useless machine, collection, facts, achievements
    src/experiments  one file per experiment, loaded as separate modules
    tests/e2e.mjs    desktop, keyboard, touch and reduced-motion checks

To add an experiment: add it to `src/lib/experiments.ts`, create its component, register it in `src/App.tsx`.
Progress is stored in localStorage under `useless-lab:*`.
