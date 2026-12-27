# learning-swahili

App/website for me to learn Swahili before moving to Kenya.

**Sokoni Swahili** is a day-by-day course in Kenyan Swahili for a complete beginner: 74 numbered days in eight stages, about 1,000 words with example sentences, conversations with audio, stories, spaced reviews, drills, and practice conversations with Claude.

## Use it

The live version runs as a private Claude artifact. That is where the conversations and corrections with Claude work, and where progress is saved across devices.

To run it from this folder, serve it and open http://localhost:8123. Everything works except the parts that need Claude, and progress stays in that browser.

```bash
python3 -m http.server 8123
```

To make one file that works without internet, `sokoni-offline.html`:

```bash
python3 tools/build-offline.py
```

## What is where

| Folder | What it holds |
| --- | --- |
| `src/` | The text of the 14 beginner lessons and the longer parts of every lesson. Edit here, then run `python3 src/build.py` to remake `js/basics.js`. |
| `js/` | Lessons (`content.js`, `level2a.js`, `level2b.js`, `basics.js`), words, stories, and the app (`app.js`, `core.js`, `lib.js`). |
| `css/` | The look. |
| `audio/` | All recordings, one pack per lesson or word set. `index.js` says where each sentence sits. |
| `voice/` | A Swahili voice that runs in the browser and can say any sentence. |
| `tools/audio/` | Scripts that record new sentences and rebuild the packs. They need `ffmpeg`, Python with `numpy`, `piper-tts` and `sherpa-onnx`, and two downloaded models. |
| `tests/` | Checks. `node tests/logic.js` and `node tests/content.js` run alone; the others need Playwright and the local server. |

Saved progress depends on the Swahili text of each phrase and on each lesson's position in `DAYS`. Add new lessons at the end and place them with `ORDER` in `src/build.py`.

## Honest limits

The course was written with Claude and checked against dictionaries and proverb collections, but no native speaker has reviewed it. The voice is synthetic.

## Credits

Stories are from [African Storybook](https://www.africanstorybook.org), CC BY, by the authors and translators named with each story. The voice is the Piper voice `sw_CD-lanfrica-medium`, trained on the [Lanfrica Kiswahili TTS dataset](https://lanfrica.com/record/kiswahili-tts-dataset); its terms are listed there. It runs with ONNX Runtime Web.
