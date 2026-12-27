# Sokoni Swahili

A day-by-day course in Kenyan Swahili, for a complete beginner. I started it because I'm moving to Kenya and wanted to be able to talk with people there, not only recite phrases.

**[Try the demo](https://nickbeneyl4-alt.github.io/learning-swahili/)**. It runs in the browser with nothing to install. Conversations with Claude are shown as an example there.

![The first page: "Start here", with day 1 laid out in numbered steps](docs/start.png)

| Always one next step | Grammar in plain words | Prices by ear |
| --- | --- | --- |
| ![Day 10, with the button for the next step](docs/day.png) | ![A grammar page about past, present and future](docs/lesson.png) | ![A listening drill for prices](docs/drill.png) |

## What it does

- **A clear path:** 84 numbered days in nine stages. Each day is split into short steps, and one button always opens the next.
- **Listening everywhere:** 6,334 recorded clips cover every phrase, word, conversation and story.
- **Spaced reviews:** each card comes back just before it's likely to be forgotten.
- **Speaking practice:** Claude plays a neighbour, a friend or a seller, at the learner's level, and corrects mistakes.
- **Word games:** a vocabulary quiz, matching pairs, sorting, putting words and conversations in order, spelling and odd one out. Each round ends with the words you missed, and one tap adds them to your reviews.
- **Drills:** prices by ear, dictation, verb building, noun agreement and the Swahili clock.

## How it works

It is plain HTML, CSS and JavaScript, with no framework and no build step for the app itself.

- **Reviews** (`js/lib.js`): a spaced-repetition scheduler. The gap before a card returns grows or shrinks with how well it was remembered.
- **Speech scoring** (`js/lib.js`): lines up what the browser heard with the target sentence, word by word, and tolerates small spelling differences.
- **Progress on several devices** (`js/core.js`): two copies are merged, so work done offline on one device isn't overwritten by another.
- **Audio** (`audio/`, `tools/audio/`): sentences are generated with a Swahili voice, then checked by a speech recogniser. Weak ones are recorded again. Clips are packed into 149 files, and the app cuts out each one by its position.
- **Voice in the browser** (`voice/`): the same voice model runs on the device with ONNX Runtime Web, so new sentences can be spoken too.
- **Tests** (`tests/`): cover the logic, the content, the audio files, every lesson page at phone width, every button, every word game played to the end, sync between two devices and the offline copy.

## How it was made

I set the goals, looked at it as the learner and decided what to change. Claude (Claude Code) wrote the code and the lesson content.

One example: the first version leaned too much on markets and didn't show where to begin. I asked for a conversational course with a clear starting point, which led to the numbered path and 14 new beginner lessons.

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
| `src/` | The text of 24 lessons (14 for beginners, 10 advanced) and the longer parts of every lesson. Edit here, then run `python3 src/build.py` to remake `js/basics.js`. |
| `js/` | Lessons (`content.js`, `level2a.js`, `level2b.js`, `basics.js`), words, stories, the word games (`games.js`) and the app (`app.js`, `core.js`, `lib.js`). |
| `css/` | The look. |
| `audio/` | All recordings, one pack per lesson or word set. `index.js` says where each sentence sits. |
| `voice/` | A Swahili voice that runs in the browser and can say any sentence. |
| `tools/audio/` | Scripts that record new sentences and rebuild the packs. They need `ffmpeg`, Python with `numpy`, `piper-tts` and `sherpa-onnx`, and two downloaded models. |
| `docs/` | Pictures for this page, made by `tests/screenshots.js`. |
| `tests/` | Checks. `node tests/logic.js`, `node tests/content.js` and `python3 tests/audio.py` run alone; the others need Playwright and the local server. |

Saved progress depends on the Swahili text of each phrase and on each lesson's position in `DAYS`. Add new lessons at the end and place them with `ORDER` in `src/build.py`.

## Honest limits

The course was written with Claude and checked against dictionaries and proverb collections, but no native speaker has reviewed it. The voice is synthetic.

## Credits

Stories are from [African Storybook](https://www.africanstorybook.org), CC BY, by the authors and translators named with each story. The voice is the Piper voice `sw_CD-lanfrica-medium`, trained on the [Lanfrica Kiswahili TTS dataset](https://lanfrica.com/record/kiswahili-tts-dataset). Piper lists that dataset as [non-commercial](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md), so the voice and the recordings here are for personal, non-commercial use. The voice runs with ONNX Runtime Web.
