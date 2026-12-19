# Ahmed Elsersy · Mobile portfolio
**Flutter Developer · Android & iOS**

I build Arabic and English mobile apps with Flutter and Dart. My work covers offline speech recognition, background audio, media processing, and accessible reading interfaces.

[Portfolio](https://ahmedelsersyx10.github.io/my_portfolio/) · [LinkedIn](https://www.linkedin.com/in/ahmedelsersyx10/) · [Résumé](https://ahmedelsersyx10.github.io/my_portfolio/AhmedelsersyCV.pdf)

## App previews

| Ghaith Muslim | SnapSave | Itqan | Athir |
| --- | --- | --- | --- |
| ![Ghaith Muslim reader](public/projects/ghaith/en/02.webp) | ![SnapSave for Android](public/projects/snapsave/screens/01.webp) | ![Itqan recitation practice](public/projects/itqan/en/01.webp) | ![Athir player](public/projects/athir/en/01.webp) |

## Released apps

| App | What I built |
| --- | --- |
| [Ghaith Muslim](https://play.google.com/store/apps/details?id=com.ghaith.muslim.app) | Location-based prayer times, reminders, Quran reading and a Hadith library. |
| [SnapSave](https://ahmedelsersyx10.github.io/snapsave-releases/) | Android share integration, local audio and video processing with FFmpeg, and background playback. |

## In testing

- **Itqan** checks recitation word by word using on-device speech recognition with sherpa-onnx.
- **Ayaat** synchronizes verse highlighting with audio across a 604-page reader.
- **Athir** supports streaming and offline listening across 244 reciters and 16 recitation traditions.
- **My Expenses** tracks multiple wallets, category budgets, and spending trends.

## Portfolio source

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
