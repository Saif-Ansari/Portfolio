# Saif Ansari · Senior Frontend Engineer

[Portfolio](https://saif-ansari.vercel.app/) · [Try the picking simulation](https://saif-ansari.vercel.app/#demo) · [Engineering decisions](https://saif-ansari.vercel.app/#work) · [Résumé (PDF)](https://saif-ansari.vercel.app/Saif-Ansari-Resume.pdf)

I build interfaces for warehouse operators and cloud robotics teams. This React and Vite site pairs four engineering case studies with an interactive example you can run without an account.

## Try a failure case

Start a pick, scan an item and put it into a tote. Cut the connection before finishing. The simulation blocks new actions while disconnected and keeps the existing counts when you reconnect. Try reporting a missing item on a second run.

The simulation uses fictional data. It contains no customer code or warehouse records.

## Read the code

- [Picking rules](src/demo/pickingFlow.js) keep workflow transitions independent of rendering.
- [Tests](src/demo/pickingFlow.test.js) exercise the workflow and its failure cases using the Node.js test runner.
- [Robot operator interface](src/demo/Demo.jsx) connects the controls and robot visualisation to those rules.
- [Case studies](src/components/Work.jsx) cover operator UX, bundle analysis, independent releases and fleet alerts.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm test
npm run dev
```

The demo runs without a backend. Set `VITE_FORMSPREE_URL` in `.env.local` to enable form delivery. Run `npm run build` to generate the production site in `dist/`.
