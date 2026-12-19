# Dockly

**Live link:** https://academicanarchist97.github.io/dockly/

Turns a spare phone into a desk dock: big clock, date, weather, battery and a focus timer (15, 25 or 45 minutes, then a 5-minute break).

## Look

Minimal racing style: carbon black, red accent stripe, bold slanted timing digits.

## ADHD focus features

- **Start lights:** five red lights come on before each focus session, then go out. A clear signal to begin.
- **Lap progress bar:** the timer fills a track-style bar so you can see time passing.
- **Colour time left:** the bar is green, turns yellow at halfway and red in the last fifth.
- **Pit stop warning:** a chime and flashing label two minutes before a session ends.
- **Auto break:** a 5-minute break starts by itself when a focus lap ends.
- **Break prompts:** each break shows one short idea, e.g. drink water or stretch.
- **Daily lap target:** shows laps done against your goal (e.g. 3/6). Tap the lap counter to change the goal.

## Salaah and sun widgets

- Five salaah times for Springs, Gauteng: Karachi method (Fajr and Esha at 18°) with Hanafi Asr, from the free AlAdhan service
- The next salaah is highlighted in red with a countdown, e.g. ASR IN 1H 14M; past ones fade
- Sunrise and sunset in the SUN box
- Times are fetched once a day and saved, so they still show offline

Calculated times can differ by a minute or two from a masjid timetable. Use `salaahAdjust` to line them up.

## App shortcuts (Android)

Tap the screen and Spotify and Calendar buttons appear at the top right, next to the timer buttons. Each one opens the app, or its website if the app is not installed.

To add another app, copy a line in `SETTINGS.apps` and change the label, `package` (the `id=` part of the app's Play Store link) and `web` fallback. Leave `scheme` as `''` only if the app has no link scheme. Otherwise copy one you know works.

## What it does

- Clock and date, large enough to read across a desk
- Weather from Open-Meteo (free, no API key), using your location or Johannesburg as fallback
- Battery level and charging state (Android Chrome)
- Focus 15, 25 or 45 / Break 5 timer with a beep and vibration at the end (the Box button stops it)
- Keeps the screen on while open
- Red, dimmed night mode from 22:00 to 06:00
- Shifts the content a few pixels each minute to protect the screen from burn-in
- Works offline after the first load (weather excepted)

Tap the screen to show the buttons. They hide again after 5 seconds.

## Set it up on the phone

The phone has to load Dockly over HTTPS, or screen-on, location and offline mode will not work.

1. Open https://academicanarchist97.github.io/dockly/ in Chrome on the phone.
2. Add it to the home screen: Chrome menu > **Add to Home screen**, or Safari share button > **Add to Home Screen**.
3. Open it from the home screen icon, tap once and press **Full**.
4. Put the phone on a charger in landscape.

Phone settings that help:

- Android: Settings > Developer options > **Stay awake** while charging
- Turn off auto-lock, or set it to the longest time
- Turn on Do Not Disturb so notifications do not cover the clock

## Change the settings

Edit the `SETTINGS` block near the top of the script in `index.html`:

| Setting | What it changes |
|---|---|
| `hour12` | `true` for 3:45 PM style |
| `nightStart`, `nightEnd` | Hours for red night mode |
| `fallbackLat`, `fallbackLon` | Weather location if location access is refused |
| `weatherEveryMin` | How often the weather refreshes |
| `shiftEveryMin` | How often the burn-in shift runs |
| `focusOptions` | Focus lengths, one button each (now 15, 25, 45) |
| `breakMin` | Break length (now 5) |
| `salaahLat`, `salaahLon` | Location for salaah times (now Springs) |
| `salaahMethod`, `salaahSchool` | Calculation method and Asr school |
| `salaahAdjust` | Minutes to add or subtract per salaah |
| `startLights` | `false` to skip the start lights |
| `autoBreak` | `false` to stop breaks starting by themselves |
| `pitWarnMin` | Minutes of warning before a session ends |
| `lapTarget` | Default daily lap goal |
| `breakPrompts` | The list of break ideas |

## Test on a computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
