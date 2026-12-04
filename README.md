# advent-calendar

A festive, responsive countdown with 31 beginner-friendly GitHub Copilot lessons, practical prompts, and mini challenges.

## Run locally

Requires Node.js 22.12+ (or 20.19+).

```sh
npm install
npm run dev
```

Run `npm run build` for a production build and `npm run preview` to preview it. Deploy the generated `dist` directory to a static host.

## How it works

- Doors unlock at local midnight on December 1–31 of the current year. Earlier December doors remain available.
- Outside December, doors await the next December. **Explore all days** makes every lesson available any time of year.
- The countdown targets the next January 1 using the device’s local time.
- Completed lessons are saved in this browser’s localStorage. No account or personal data is collected. If storage is unavailable, progress lasts only for the current visit.
- This is a self-paced learning calendar, not a secure time gate: unlocks use the device clock. Completion is retained across years.
- Copilot access requires a GitHub account and an eligible plan. The calendar itself is free and independent of GitHub.

Built with vanilla JavaScript, CSS, and Vite. Google Fonts are optional; system fonts are used when unavailable.
