# Personal Portfolio — Saif Ansari

A dark-themed personal portfolio built with React 18 + Vite. No UI frameworks — plain CSS per component.

**Live site:** https://saif-ansari.vercel.app

---

## Tech Stack

- **React 18** — component architecture
- **Vite** — dev server and build
- **Plain CSS** — one CSS file per component, no dependencies

---

## Getting Started

```bash
npm install
npm run dev
# Opens at http://localhost:5173

npm test
# Runs the tests for the picking demo
```

---

## Project Structure

```
src/
  components/
    Hero.jsx / Hero.css
    Work.jsx / Work.css
    About.jsx / About.css
    Experience.jsx / Experience.css
    Skills.jsx / Skills.css
    Projects.jsx / Projects.css
    Contact.jsx / Contact.css
    Navbar.jsx / Navbar.css
    Footer.jsx
  demo/
    pickingFlow.js        rules of the robot picking demo
    pickingFlow.test.js   tests for those rules
    Demo.jsx / Demo.css   the screen
    Robot.jsx             the robot drawing
  styles/
    global.css
  hooks/
    useInView.js
```

---

## Deployment

### GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json`:
```json
"homepage": "https://saif-ansari.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

```bash
npm run deploy
```

### Vercel

Push to GitHub → import on vercel.com → deploy. No config needed.

---

## Build

```bash
npm run build
# Output in /dist
```
