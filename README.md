# Xgo Speech Notes Local v1000.0

Original educational speech-notes app: dictate with your browser's built-in speech recognition if it offers one, or type/paste notes manually. Add a title and tags, see word count and reading time, search saved notes, copy them, and export .txt or JSON. Notes are stored in localStorage on this device/browser.

## How to use — step by step
1. Open `index.html` (preview link first — nothing goes live until moelzy approves).
2. In Record, tap **Start recording** if your browser supports speech recognition and allow the microphone, or type/paste in the note box. Live interim words appear in the dashed box; finished phrases are added to the note text.
3. Check and fix the transcript, add a title and comma-separated tags, and check word count / reading time. Or tap **Load sample note** to try it straight away.
4. Tap **Save note**. Find, search, load/edit, copy, export or delete notes in Notes (delete asks for confirmation).
5. In Data, export all notes as `.txt` or JSON, import a JSON backup, or delete all notes.

## Honest limits
- This app has no speech-recognition engine or model of its own and does **not** claim fully offline transcription. Dictation uses the browser's built-in `SpeechRecognition` only if available; some browsers may send audio to their own speech service. That is the browser's service, not this app.
- If speech recognition is unsupported or the microphone is blocked, the app says so plainly and manual typing/paste always works.
- No cloud by this app: no account, no tracking, no network calls in the page. Saved notes stay in localStorage on this device/browser; clearing browser/site data can delete them, so export a backup.
- Accuracy depends on browser, microphone, accent and noise. Always proofread, especially names and numbers. For secrets, type instead of dictating unless you trust your browser's speech service.
- Single-file app, phone-first, left scrolling spacey 3D nebula icon rail, dark terminal style. The page itself works offline for typing/saving/search/export; dictation may not, depending on the browser.
- Preview before going live: moelzy checks the local `index.html` preview first; nothing is published, pushed to GitHub or offered by subscription until he approves.

## Price
Subscription A$20/month. By Joel Garland / Xgo.

## Permission to code
Ask first: open an issue, pull request only, at least one approval from moelzy, moelzy merges himself. All Rights Reserved.

## Tests
Run `node test.js` (structural checks plus pure-logic checks extracted between the LOGIC markers).

## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, embedded as favicon and watermark, spacey 3D icon buttons, smaller clearer font (15.5px, 15px on phone).
- Labelled SVG picture diagram in Guide, "How it works — picture guide": Speak or type → Check transcript → Title & tags → Save & export, with an honest caption about browser speech services.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Speech Notes Local uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Original educational speech-notes app: dictate with your browser's built-in speech recognition if it….
