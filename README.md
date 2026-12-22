# ryme-site

The landing page for Ryme Wallet, at https://rymewallet.com

Static files, no build: `index.html`, `terms.html`, `privacy.html`, `style.css`, `page.js`. The design is Arsenii's "Landing v4" in Figma, drawn at 1440 wide and shown at 90% on anything wider than a phone. Phone, tablet and very wide layouts are ours.

- `img/`: exported from the Figma frame. The phone screens are `screen-*.svg` under `frame.webp` (iPhone 18 Pro, silver, drawn by James Jingyi: github.com/jamesjingyi/mockup-device-frames).
- `fonts/`: Kripa and Geist, both OFL. Kripa is cut without digits on purpose, so figures fall through to Geist as in the design.
- Coin prices come live from Hyperliquid. If that fails, the pills show names only.

## Run it

    python3 -m http.server 4477

Then open http://localhost:4477.

## Test it

Look at it at 1440, 1000 and 390 wide, open each question, and scan the QR code.

## Where the buttons go

Every button opens the Telegram bot, `t.me/rymewallet_bot`. The QR code goes through `/D` and `/download` in `vercel.json`, so it follows whatever `/download` points at. When the iPhone app is on the App Store, point `/download` there and add its button beside the Telegram one.

## Keep it true

The page, `terms.html` and `privacy.html` say what the app does today. When the fee, the coins, the platforms or what the server keeps change, change them here too. The app's own words are in its Settings, Terms.

## Ship it

Push to `main` and it is live on rymewallet.com within a minute, whoever pushed it. This repo has to stay public for that: on a private one Vercel only deploys its owner's commits. Use a branch to try something first.

## This repo is public

Everything in it, and in its history, can be read by anybody. No keys, notes, contracts or personal addresses. GitHub refuses a push with a known kind of key in it, and `tools/check-public.sh` runs on every push. Run it yourself before you push. If something private gets in, deleting it is not enough: replace the key.
