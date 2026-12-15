# Contributing to KATGHARA

Thanks for helping. The game is plain ES modules with no build step, so setup takes a minute.

```powershell
python serve.py     # http://localhost:5178
npm test            # rules + case data checks
```

Add `?debug` to the URL and you get `window.__kg` with the game state, `play("trial")` to jump to a phase,
and the ×2 button to skip dialogue.

## Where things live

| Want to change | Edit |
|---|---|
| Evidence, documents, places, witnesses, endings | `js/case/case0N.js` |
| Verdict maths | `js/case/rules.js` (tested) |
| A scene's script and staging | `js/phases/` |
| A character or a set | `js/art/cast.js`, `js/art/sets.js` |
| Camera, sound, captions, voices | `js/engine/` |

## Ground rules

1. **No binary assets.** Art is SVG, sound is WebAudio. Voice clips are optional files listed in `voice/manifest.json`.
2. **Keep tests green.** A new case needs a test that its best ending is reachable and its worst is too (see `tests/case02.test.mjs`).
3. **One bold idea per screen.** Don't pile on decoration.
4. **Cases must be morally grey.** Nobody on screen is clean, and the player's choices should cost something.
5. **Small PRs.** One change, one reason. Say how you checked it.

## Good first issues

Look for the `good first issue` label. Case pitches and translations are welcome too.
