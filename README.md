# GamersDC - The Handcrafted Journey

A visually stunning, cinematic scrollytelling experience built for GamersDC. This website features deep parallax effects, "The Climber" manga aesthetic, and a custom-engineered HTML5 video frame-scrubbing engine to tell the story of ascending a mountain alongside two open-source projects:

1. [work.gamersdc.in](https://work.gamersdc.in) - An opensource productivity tool in beta.
2. [focus.gamersdc.in](https://focus.gamersdc.in) - A minimalist pomodoro timer like no other.

## Features
- **Cinematic Scrollytelling**: An 800vh vertical scroll track linked to a custom `All-Intra` encoded HTML5 video animation.
- **Frame-by-Frame Scrubbing**: Advanced 24fps Javascript quantization and LERP math for flawless, non-jittering playback tied perfectly to the user's scroll speed.
- **Handcrafted Manga Aesthetic**: CSS screentones, hand-drawn vector panel-borders, and carefully curated typography (`Cinzel` and `Caveat`).
- **Scroll Throttling**: Natively limits rapid scroll velocity to enforce cinematic presentation pacing.

## Local Development
This project is built using a highly optimized Vanilla **Vite** architecture for maximum performance.

1. Ensure Node.js is installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the hot-reload development server:
   ```bash
   npm run dev
   ```

## Production Building
To compile an optimized static bundle for deployment:
```bash
npm run build
```
This generates the final `/dist` folder which can be hosted instantly worldwide.
