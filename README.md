# Ahmed Elsersy · Mobile portfolio
**Flutter Developer · Android & iOS**

I build Arabic and English mobile apps with Flutter and Dart. My work covers offline speech recognition, background audio, media processing, and accessible reading interfaces.

[Portfolio](https://ahmedelsersyx10.github.io/my_portfolio/) · [LinkedIn](https://www.linkedin.com/in/ahmedelsersyx10/) · [Résumé](https://ahmedelsersyx10.github.io/my_portfolio/AhmedelsersyCV.pdf)

Founder of [Elsersy Labs](https://elsersy-dev.ahmedelsersy101.workers.dev/), an independent software studio.

## App previews

| Ghaith Muslim | SnapSave | Itqan | Atheer |
| --- | --- | --- | --- |
| ![Ghaith Muslim reader](public/projects/ghaith/en/02.webp) | ![SnapSave for Android](public/projects/snapsave/screens/01.webp) | ![Itqan recitation practice](public/projects/itqan/en/01.webp) | ![Atheer player](public/projects/athir/en/01.webp) |

## Released apps

| App | What I built |
| --- | --- |
| [Ghaith Muslim](https://play.google.com/store/apps/details?id=com.ghaith.muslim.app) | Location-based prayer times, reminders, Quran reading and a Hadith library. |
| [SnapSave](https://ahmedelsersyx10.github.io/snapsave-releases/) | Android share integration, local audio and video processing with FFmpeg, and background playback. |

## In testing

- **Itqan** checks recitation word by word using on-device speech recognition with sherpa-onnx.
- **Ayaat** synchronizes verse highlighting with audio across a 604-page reader.
- **Atheer** supports streaming and offline listening across 244 reciters and 16 recitation traditions.
- **Spendly** tracks multiple wallets, category budgets, and spending trends.
- **SnapPDF** scans documents and manages PDF files.
- **PlayBox** offers offline games and puzzles.
- **BillCraft** creates invoices, estimates and receipts.
- **FocusLoop** combines focus sessions with habit tracking.
- **VidZip** compresses videos and extracts audio.

## Client work

**Index Pharma** is a pharmacy ordering app with branch selection, prescription upload and order tracking.

## Portfolio source

The studio owns release status in `assets/catalog.json`. The portfolio refreshes its snapshot during `npm run build` and keeps the local copy if the studio is unavailable. To test against a local studio checkout, run `node scripts/sync-catalog.mjs ../studio/assets/catalog.json` followed by `npx vite build`. A new ID needs a case study and matching snapshot before release. The four newer galleries use the existing studio images.


The portfolio uses React and Vite. It supports Arabic and English, right-to-left and left-to-right layouts, and light and dark themes.

- [Project data](src/data/projectsData.js) contains app features, screenshots and release links.
- [Interface copy](src/data/translations.js) contains the Arabic and English text.
- [Sections](src/sections/) contains the app gallery, project catalog and developer profile.

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite under `/my_portfolio/`. Run `npm run lint` and `npm run build` before deployment. Use `npm run preview` to inspect the production build.

