# ChessHack: Chess Master

A desktop launcher for [chesshook](https://github.com/0mlml/chesshook) with a clean settings panel. It opens chess.com in its own window and applies your settings live, with no browser extension or userscript manager needed.

Made by Script Kittens.

![Chess Master launcher](docs/screenshot.png)

## Read this first

**This project is for educational purposes and for practice against chess.com computer bots only.**

- Do not use it in games against other people. Doing so is cheating, it is unfair to your opponent, and it breaks chess.com's Fair Play policy.
- If you use it against real players, that is your decision and your responsibility. You are solely responsible for any account restriction, closure or ban that follows. The authors accept no liability for it.
- **Autoplay is dangerous.** It plays moves for you with engine-level accuracy, which is the easiest thing for fair-play detection to flag. It is off by default. Do not use it on an account you care about.
- Nothing in this project is "undetectable" or "safe", and no setting makes it so. Randomised move times do not change that.

## Features

- **Autoplay** with a configurable move-time range (off by default)
- **Engines:** Betafish (about 2300 Elo), CCCP, Random
- **Betafish thinking time** from 0 to 10 seconds per move
- **Play as:** auto detect, white or black
- **Helpers:** queue the next game, show threats (hanging, pinned and mating pieces), solve puzzles
- **Legit mode:** turns the engine and autoplay off
- **Computer-game tools:** Scholar's mate and force draw
- Changes apply live while chess.com is open

Chesshook's own settings, console and exploit windows are still available inside the chess window (Alt+K, Alt+C, Alt+L).

## Download

Get `SK-Chess-Master.exe` from the [Releases](../../releases) page. It is a single portable file, so there is nothing to install.

Windows SmartScreen may warn you the first time, because the exe is not code-signed. Choose **More info**, then **Run anyway**. You can also build it yourself, as shown below.

The app is large (about 70 MB) because Electron bundles a full copy of Chromium. The project's own code is under 1 MB.

## Build from source

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm start          # run in development
npm run build      # writes dist/SK-Chess-Master.exe
```

## Known limitations

- chess.com sits behind Cloudflare. The security check can hang inside Electron on some machines.
- Windows only. Other platforms are untested.
- The external engine and the threat and move colour settings from chesshook are not in the launcher. Use Alt+K in the chess window for those.

## Credits and licence

This project is licensed under the **GNU Affero General Public License v3.0**. See [LICENSE](LICENSE).

It builds on other people's work, with their licences reproduced in [NOTICE.md](NOTICE.md):

- [chesshook](https://github.com/0mlml/chesshook) by ml (MIT)
- [Betafish](https://github.com/Strryke/betafish) by Gavin Ong (MIT)
- [vasara](https://github.com/0mlml/vasara) by ml (AGPL-3.0)

Not affiliated with or endorsed by chess.com.
