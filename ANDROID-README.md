# Town Story Studio — Android 3D browser build

## What this build does
- Runs as an installable Progressive Web App in Android Chrome.
- Renders a vertical, procedural Roblox-style 3D town scene using Three.js/WebGL.
- Preserves the exact signature opening: `In this town, everyone has superpowers. But there's a strange rule... You see, no one gets to control what they got...`
- Turns each script paragraph into a timed scene beat and selects a procedural power look from story keywords: time stop, fire, electricity, ice, teleportation, gravity/flying, and speed.
- Uses the user's supplied background track. `audio/town-story-bg.mp3` was converted from `audio/original-user-bg.mp4` and audio-compared; it matches the supplied source. It starts at 0:00, loops, and automatically ducks while narration is active.
- Accepts narration made separately in Fish Audio (or another audio tool), then records the 3D canvas, narration, captions, and music together as a vertical WebM.
- Does not require voice API keys, Cloudflare, or a paid voice service inside the app.

## Run on Android
1. Extract this ZIP.
2. Upload the **contents** of this folder to a GitHub repository (not the ZIP itself).
3. In GitHub, open Settings → Pages. Publish the main branch from the root folder.
4. Open the published `studio.html` page in current Chrome on Android. Internet is required to load Three.js from jsDelivr.
5. In Chrome's menu, choose **Add to Home screen** (or **Install app**, if offered).

## Make a video
1. Open Town Story Studio and write your story after the exact signature opening. The app inserts the opening if it is missing.
2. Put each story beat in its own paragraph. Keep the script to 40 paragraphs or fewer for phone memory/rendering limits.
3. Create the Roblox rant narration in Fish Audio yourself and save the audio file to your phone.
4. Upload that narration in the **Roblox rant narration** section.
5. Tap **Build story preview**, then **Play preview** to check the scene.
6. Tap **Render video**. Keep Chrome open, the screen awake, and the phone cool while rendering.
7. Save the generated `.webm` file. If your editor requires MP4, convert the WebM after export using a trusted video editor/converter.

## Honest limits
- This is a real-time procedural 3D/WebGL scene generator, not a fully autonomous AI film director. The current Android scene uses one reusable block-style hero and a procedural town; it does not create a unique cast, detailed bespoke location, or custom animation for every script line.
- Power visuals are procedural keyword-driven effects, not AI-generated bespoke VFX.
- Captions are estimated from the script and distributed across the narration duration. They are not word-level speech recognition or forced alignment, so review subtitle timing before publishing.
- Export is WebM, not MP4. Browser recording support, memory, thermal throttling, battery, and free storage vary by Android device.
- Keep an internet connection available for the Three.js CDN module. Installable PWA support requires HTTPS (GitHub Pages provides it).
- The app has not been verified on a physical Android phone in this environment. Test a short 10–15 second story first.

## Checks performed for this package
- JavaScript syntax checks passed for the app engine, Android scene, and service worker.
- Confirmed the bundled playback music is an audio conversion of the supplied MP4 (audio correlation approximately 1.0 over the comparison segment).
- Verified the project contains the Three.js scene engine, procedural scene, character kit, face/hair/outfit assets, and Android PWA shell.
- A full Android-device render and export test remains unverified.
