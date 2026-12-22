# Radeczek 98

[![wakatime](https://wakatime.com/badge/user/88c0c8ff-9cac-41bf-a5b4-9379dde98162/project/c7e81bc5-4ca4-4500-8031-b7b0f0d3f712.svg)](https://wakatime.com/badge/user/88c0c8ff-9cac-41bf-a5b4-9379dde98162/project/c7e81bc5-4ca4-4500-8031-b7b0f0d3f712)

My personal website, pretending to be an operating system from 1998.
Live at **[mateusz-bieniek.xyz](https://mateusz-bieniek.xyz)**.

![Radeczek 98 desktop with several windows open](.github/screenshot.png)

```
C:\>ver
Radeczek 98 [Version 4.10.2005]
Hand-written. No frameworks were harmed.
```

## What's inside

| Program | What it does |
|---|---|
| **About me** | System Properties, with an uptime counter that has been running since 2005 |
| **What I do** | A task manager where my interests are processes. `coffee.exe` always wins |
| **Network** | Animated map of the homelab. Details classified |
| **Command Prompt** | A working terminal. Start with `help` |
| **Contact** | Dials in over a 56k modem first, then shows the address book |
| **Display** | Five wallpapers, a CRT filter and flat 95-style title bars |
| **Recycle Bin** | Everything the previous version of this site was made of |

There is also a BIOS boot sequence, draggable windows, a screensaver that
starts after 90 seconds, synthesised sounds (off by default, the speaker
is in the tray), a coffee cup assistant called Mug, and a blue screen you
have to go looking for.

The site speaks English and Polish. It follows the browser language, and
the `EN`/`PL` button next to the clock switches it. So does `lang pl` in
the terminal.

## How it's built

Plain HTML, CSS and JavaScript, written by hand. No build step, no
dependencies, no CDN, no cookies, no tracking.

| File | Size |
|---|---|
| `index.html` | 17 kB |
| `index.js` | 36 kB |
| `styles.css` | 12 kB |
| `img/avatar.png` | 7 kB |

The icons are inline SVG drawn pixel by pixel, the wallpapers are CSS
gradients and the sounds come from the Web Audio API, so the whole page
is about 75 kB before compression. It respects `prefers-reduced-motion`,
works with a keyboard and falls back to full-screen windows on a phone.

## Running it locally

```bash
git clone https://github.com/radeczekuwu/personal-website
cd personal-website
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening `index.html` straight from
disk works too.

## Deploying

Copy everything except `README.md` and `.github/` to the web root of any
static host. `.htaccess` is for Apache and sets compression, caching, a
custom 404 page and a strict Content Security Policy. When you change
the CSS or JS, bump the `?v=` number in `index.html` so browsers fetch
the new files.

## Easter eggs

A few to get you started: `coffee`, `matrix`, `sudo`, `ping homelab`,
and try emptying the Recycle Bin.
