# THE USELESS LAB™
### Solving problems nobody has.

<p align="center">
  <img src="public/og-image.png" alt="THE USELESS LAB — The Internet's Most Useless Place" width="100%">
</p>

<p align="center">
  <strong>A digital museum of wonderfully pointless experiments.</strong>
  <br>
  Strange interactions. Absurd discoveries. Absolutely no productivity.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/STATUS-READY%20TO%20DEPLOY-22c55e?style=for-the-badge" alt="Status">
  <img src="https://img.shields.io/badge/REACT-18%2B-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
  <img src="https://img.shields.io/badge/TYPESCRIPT-STRICT-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/VITE-POWERED-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/LICENSE-ALL%20RIGHTS%20RESERVED-lightgrey?style=for-the-badge" alt="License">
</p>

---

## ✦ What is THE USELESS LAB?

The internet is full of tools designed to make people more productive.

We decided to build something different.

**THE USELESS LAB™** is an interactive digital playground filled with bizarre experiments, pointless inventions, unexpected discoveries and deliberately unnecessary features.

It is a place where:
- Buttons have absolutely no respect for your intentions.
- Loading bars have their own definition of progress.
- Bananas have more personality than some people.
- Ducks investigate mysteries nobody asked them to solve.
- Achievements reward you for doing practically nothing.

Every interaction is designed to create a little surprise.

**The objective isn't productivity. It's the experience.**

---

## ✦ Explore the Experiments

The laboratory currently contains eight interactive experiments.

| Experiment | Description |
|---|---|
| **01. Don't Click** | A button that becomes increasingly difficult to click as you progress through escalating levels. |
| **02. Banana Rotator** | A draggable 3D banana that reacts to your movements and has its own ridiculous lifecycle. |
| **03. Infinite Loading** | A progress indicator that refuses to cooperate with conventional expectations. |
| **04. Duck Detective** | Investigate absurd cases, collect clues and let a suspicious duck deliver its verdict. |
| **05. Useless Fortune** | Crack open a fortune cookie to discover your entirely questionable future. |
| **06. Nothing Button** | An exhibit dedicated to the achievement of absolutely nothing. |
| **07. Productivity Destroyer** | A bubble-wrap experience that transforms your time into a completely unnecessary performance report. |
| **08. Random Nonsense** | A random mission generator that assigns you wonderfully pointless tasks. |

---

## ✦ Beyond the Experiments

The laboratory is designed to reward curiosity.

### The Useless Machine
A central interactive installation that has one defining characteristic: it switches itself off when you switch it on.

It reacts to attention and behaves differently depending on how often you interact with it.

### The Duck Commentator
A collection of contextual duck reactions that respond to visitor behaviour.

The duck observes, comments and occasionally judges your decisions.

### Hidden Discoveries
Explore the interface carefully. There are secret interactions, unexpected surprises and hidden discoveries waiting to be found.

Some achievements are deliberately concealed until unlocked.

### Achievement System
Earn achievements through interactions, experiments and discoveries.

### Daily Challenges
Return to the laboratory for date-based challenges, track your progress and build your streak.

### Useless Leaderboard
A local leaderboard that records your activity and ranks your visits on your own device.

### Certificates of Nothing
Generate personalised certificates celebrating your most pointless accomplishments.

### Sound Design
Optional synthesised sound effects bring interactions to life. Sound is disabled by default.

### Sharing
Share individual experiments and discoveries with others.

---

## ✦ Design Philosophy

THE USELESS LAB is built around the idea that an entertaining website should feel like an experience, not just a collection of components.

**Visual direction**
- Interactive museum-inspired interface.
- Editorial typography and expressive layouts.
- Paper grain, halftone and exhibition-inspired textures.
- Distinct visual identities for individual experiments.
- Carefully designed motion and transitions.
- Responsive layouts for desktop, tablet and mobile.

**Interaction principles**
- Every visible control should have a meaningful behaviour.
- Animations should enhance the experience rather than interrupt it.
- Reduced-motion preferences should be respected.
- Keyboard navigation and accessibility are considered throughout the interface.

---

## ✦ Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based interface |
| TypeScript | Type safety and maintainability |
| Vite | Development server and production bundling |
| Tailwind CSS | Styling and responsive layouts |
| Framer Motion | Animations and transitions |
| Lucide React | Interface icons |
| HTML5 Canvas | Custom visual effects and interactive graphics |
| LocalStorage | Local progress and visitor data |
| Node.js | Development and build environment |

---

## ✦ Getting Started

Want to explore the source code or run the laboratory locally?

Follow these steps.

### Prerequisites

Install the following:

- [Node.js](https://nodejs.org/) — use the version specified in `.nvmrc`, if supported by your environment.
- npm — included with Node.js.
- Git — recommended for version control.

### 1. Clone the repository

```bash
git clone https://github.com/sh4shanks/useless-lab.git
```

### 2. Enter the project directory

```bash
cd useless-lab
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Copy `.env.example` to `.env` if the project requires environment configuration.

Set your public website URL:

```env
VITE_SITE_URL=https://the-useless-lab.vercel.app
```

For local development, use the appropriate local URL.

Never commit private environment files or secrets.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL printed in your terminal.

### 6. Build for production

```bash
npm run build
```

### 7. Preview the production build

```bash
npm run preview
```

---

## ✦ Testing

The project includes automated test suites covering core functionality, interactions and production readiness.

Run the complete test suite:

```bash
npm test
```

Additional commands, if available in the project scripts:

```bash
npm run build
npm run launch-check
```

The reported Milestone 4 development results include:

- 391 automated checks across four test suites.
- Successful TypeScript compilation.
- Successful production build.
- Accessibility checks with axe-core.
- Responsive layout checks across multiple viewport sizes.
- Reduced-motion and keyboard interaction checks.
- A separate single-file build verification.

These are development-reported results, not a guarantee of testing across every browser or physical device.

---

## ✦ Project Structure

The project follows a modular structure.

```text
useless-lab/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── public/
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   ├── logo.svg
│   ├── og-image.png
│   ├── site.webmanifest
│   ├── robots.txt
│   └── sitemap.xml
│
├── scripts/
│   └── launch-check.mjs
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── experiments/
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   └── ...
│
├── tests/
│   ├── e2e4.mjs
│   ├── single.mjs
│   ├── perf.mjs
│   └── ...
│
├── .env.example
├── .gitignore
├── .nvmrc
├── DEPLOYMENT.md
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vercel.json
├── vite.config.ts
└── README.md
```

*The structure above is an overview. Actual filenames and directories should match the latest project source.*

---

## ✦ Deployment

The project is configured with Vercel deployment support.

### Deploy with Vercel

1. Push the repository to GitHub.
2. Open [Vercel](https://vercel.com/).
3. Import the GitHub repository.
4. Configure the build settings according to `package.json` and `DEPLOYMENT.md`.
5. Set `VITE_SITE_URL` to your actual public URL.
6. Deploy.

Vercel can automatically rebuild the website when new changes are pushed to the connected GitHub repository.

**Important:** The project must have its placeholder domain replaced before final launch. Verify the canonical URL, sitemap, robots configuration and social metadata after deployment.

For additional deployment instructions, see [`DEPLOYMENT.md`](DEPLOYMENT.md).

---

## ✦ Performance & Accessibility

Performance and accessibility are important parts of the experience.

The project includes:

- Lazy-loaded animation dependencies.
- Responsive layouts.
- Reduced-motion support.
- Keyboard-accessible navigation.
- Focus indicators.
- Accessible interaction controls.
- Security headers.
- Production caching configuration.
- Automated CI checks.

Some browser, device and assistive-technology testing remains necessary before claiming complete cross-platform compatibility.

---

## ✦ Privacy & Data

THE USELESS LAB is designed as a client-side entertainment experience.

- Visitor progress and achievements are stored locally.
- The leaderboard represents activity on the current device, not a global ranking.
- Sound is optional and does not autoplay.
- No account registration is required for the local experience.
- Do not enter sensitive personal information into the application.

Review the source code and deployment configuration for the exact data-handling behaviour of your version.

---

## ✦ Development Roadmap

| Area | Status |
|---|---|
| Core website and eight experiments | Completed |
| Hidden discoveries and achievements | Completed |
| Duck commentator | Completed |
| Certificates and daily challenges | Completed |
| Interactive museum visual redesign | Completed |
| Responsive and accessibility improvements | Completed |
| Production build configuration | Completed |
| SEO and branding assets | Completed |
| Automated CI and test suites | Completed |
| Public deployment | Pending |
| Real-device cross-browser validation | Pending |

Future possibilities:
- More experimental exhibits.
- Additional secret achievements.
- New interactive installations.
- More elaborate sound and motion design.
- Optional global community features.

---

## ✦ Contributing

THE USELESS LAB is currently maintained as an independent creative project.

If you want to suggest an experiment, report an issue or propose an improvement, open a GitHub Issue with a clear explanation.

Please avoid submitting unrelated changes or major redesigns without discussing them first.

---

## ✦ Credits

**Created and developed by Shashank Singh.**

An independent experiment in creative development, interactive design and building things that probably didn't need to exist.

**Creative direction:** THE USELESS LAB™

**Engineering:** React · TypeScript · Vite

---

## ✦ Final Note

The internet has enough serious things.

Sometimes, it needs a useless button.

Sometimes, it needs a detective duck.

And sometimes, it just needs a place where absolutely nothing happens — beautifully.

<p align="center">
  <strong>THE USELESS LAB™</strong>
  <br>
  <em>Solving problems nobody has.</em>
  <br><br>
  <strong>BUILD. EXPERIMENT. WASTE TIME. REPEAT.</strong>
</p>

---

<p align="center">
  © 2026 THE USELESS LAB™. All rights reserved.
</p>
