---
title: 'Rewriting Bigmoji in React 19 and TypeScript'
date: '2026-04-16'
tags: ['bigmoji', 'react', 'typescript', 'vite', 'testing']
series: 'Bigmoji'
series_order: 4
draft: false
summary: 'I rewrote Bigmoji from vanilla JavaScript into React 19, TypeScript and Vite, with the image and GIF logic in a typed, tested lib layer and the UI in CSS Modules.'
---

[Bigmoji](https://bigmoji.alexjenkinson.com) splits an image or GIF into a grid of square tiles so you can post it as a large multi-part emoji in Slack. I wrote the first version in 2023 and called it Frankenstein-ish at the time. By April 2026 the vanilla JavaScript version still worked, but I did not trust myself to change it. So on 16 April I rewrote it in React 19, TypeScript and Vite. The code is public at [github.com/ParagonJenko/slackbot-multiline-emoji-js](https://github.com/ParagonJenko/slackbot-multiline-emoji-js).

If you have not read the earlier posts, they cover [where it started](/blog/bigmoji/from-emojilover-to-bigmoji-creator), [the 2.0 rebuild](/blog/bigmoji/bigmoji-2-0) and [adding GIF support](/blog/bigmoji/gif-support).

## Why rewrite

The old version had a `js/` folder with seven files. `main.js` alone was 305 lines and mixed DOM handling, state and image logic. One file, `uiHandler.js`, was empty. Styling came from Bulma loaded from a CDN, and the page shell in `index.html` loaded its scripts from CDNs.

None of that was broken. The problem was that I could not change one thing without checking everything else by hand. There were no tests, and the logic that matters (slicing images, compositing GIF frames, generating the Slack command) was tangled up with the page.

I also found a real bug while moving the code. The old command generator had this condition:

```js
if (i % gridSize === 0 & i != 0 & copy === false)
```

That is a bitwise `&`, not `&&`. It worked only because the operands happen to be booleans, which is luck rather than intent. The rewrite uses plain logic and has tests that pin the output.

## The stack

The migration commit swapped in:

- React 19 and `react-dom`
- TypeScript with `strict` on, plus `noUnusedLocals` and `noUnusedParameters`
- Vite 5 with the React plugin
- Vitest with jsdom, and v8 coverage limited to `src/lib`
- `gifuct-js` to decode GIFs and `gifenc` to encode them, replacing the older GIF libraries from the first version

Bulma and the CDN scripts went. Everything else (CropperJS, JSZip, the Segment analytics wrapper) stayed.

## A lib layer that knows nothing about React

The main structural decision was to split the code in two. `src/lib/` holds typed functions that take inputs and return outputs. `src/components/` holds the React UI and calls into the lib.

The lib files are:

- `canvas.ts`: shared helpers for making a canvas, getting a 2D context, and converting a flat tile index into a column and row
- `imageProcessing.ts`: decodes the image once, then slices all the tiles in parallel
- `gifProcessing.ts`: decodes the GIF, composites the frames, then encodes one animated GIF per tile
- `fileIO.ts`: builds the ZIP and checks the tile count matches the grid
- `utils.ts`: generates the Slack command
- `analytics.ts`: thin wrappers around page and event tracking

The GIF code was the hardest part to get right. Optimised GIFs store only the changed region of each frame, and each frame has a disposal mode saying what to do with the canvas before the next one. The lib composites every frame onto a full-size canvas first, handling those disposal modes, and only then crops each tile out. Delays are converted from milliseconds to the centiseconds GIF uses, with `??` rather than `||` so a legitimate 0ms delay is not turned into 100ms.

The React side is deliberately plain. `App.tsx` keeps one state object in `useState` and shows one of five steps: upload, crop, grid size, prefix, preview and download. There is no router and no state library, because a linear five-step flow does not need them.

## Tests

The lib commit added test files for five lib modules, and `npm test` runs them with Vitest. Installing with `npm ci` and running the suite gives 39 tests across 5 files, all passing. TypeScript's `tsc --noEmit` also reports no errors.

The split of those 39 is 10 for the Slack command, 10 for the canvas helpers, 7 for ZIP creation, 7 for GIF processing and 5 for image slicing.

There is a limit worth being honest about. jsdom has no canvas, so `test-setup.ts` stubs the 2D context and `toDataURL`, and polyfills `ImageData`. The tests check the structure of what comes out: the right number of tiles, the right file names, a valid `GIF89a` header, progress ending at 100, errors thrown on bad input. They do not check pixels. Whether a tile looks right is still something I check by eye in a browser.

The most useful tests were the boring ones. Tile naming, the tile-count check and the exact command string are where a silent off-by-one would make a Slack emoji look wrong, and those are now pinned.

## CSS Modules

The old styling was a CDN framework plus one global stylesheet. Now `style.css` holds only design tokens (CSS custom properties for the fonts, the indigo palette and card shadows) and a reset. Each component has its own `.module.css` file, and a `shared.module.css` holds the card, button and input primitives. Class names are scoped to the component, so I can change one step's styling without wondering what else it touches. There is no framework dependency left.

## The privacy policy

The last commit added a privacy policy, because the app does collect something. Images and GIFs are processed entirely in the browser with the Canvas API and are never uploaded. But the app sends anonymous usage analytics through Segment, including page views, events and the name of the file being processed (not the file itself).

The policy is written in plain English, says what is and is not collected, names the legal basis, and lists the GDPR rights. It lives in `privacy-policy.md`, and a `PrivacyPolicy` component fetches it and renders it with `react-markdown`. A footer button opens it in place of the main flow. It started from an open template and was rewritten for this project.

## What I learned

Separating the lib from the UI was worth the effort, mainly because it made the logic testable at all. If I had left the code inside components, I would have needed a browser for every check.

I would stub less. The canvas stub makes the tests fast but blind to pixel output. If I touch the slicing code again, I would look at adding a real canvas implementation for a few tests.

I also should not have left that `&` for so long. A small test around the command generator in 2023 would have caught it as intent, not luck.

The commits for this rewrite were co-authored with Claude. You can try the result at [bigmoji.alexjenkinson.com](https://bigmoji.alexjenkinson.com).
