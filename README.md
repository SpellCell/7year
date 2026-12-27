# 7 Years of Us ✦

A mobile-first anniversary experience for a story that began on **28 December 2019**.

## Experience
- Dreamy fantasy sky with animated stars and soft aurora
- Live relationship timer with years, months, days, hours, minutes and seconds
- Separate seasonal counters for winter, spring, summer, monsoon and autumn
- Interactive translucent blue glass heart with your little words
- Full-screen love letter told in four animated chapters
- Optional background music player

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Personalise before gifting
1. Replace the starter chapter text in `src/data.js` with your real memories and your own voice.
2. Add a licensed or personally owned music track at `public/music/our-song.mp3`. The music control is wired to this exact path.
3. Test on an actual phone and add any photos or private details you want to include.

## Seasonal counting
The counter uses a five-season calendar: winter (Dec–Feb), spring (Mar–Apr), summer (May–Jun), monsoon (Jul–Sep), and autumn (Oct–Nov). It counts the season already in progress on the relationship start date, then each new season that begins afterwards.

Frontend only. No backend or database is required.
