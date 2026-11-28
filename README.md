# VisualMellow — Product Demo

![VisualMellow](assets/og-image.png)

**AI sound design for video. Silent cut in, finished soundtrack out.**

VisualMellow watches your footage, decides where every sound belongs, generates it, and mixes a mastered soundtrack. You get a multi-lane timeline where every cue can still be edited, not a flattened audio file.

> **Status:** VisualMellow is in private development and is not publicly hosted yet. This repository is a showcase. Every video on the page is a screen recording of the working product.

---

## What the demo shows

### The whole workflow, in one take
| Step | What happens |
| --- | --- |
| **Upload & direct** | Drop a clip and add a one-line director's note. |
| **It watches** | A multimodal model writes a beat sheet, mood and sound palette. All of it is editable. |
| **It decides** | It places timed cues for SFX, ambience, music and narration. |
| **It mixes** | It adds natural fades, ducks under dialogue and masters the result. |
| **You finish** | You can tweak any cue, then export the mix or the MP4. |

### Samples
Real footage scored by VisualMellow, side by side with the original:
- **Coca-Cola ad:** foley, ambience and music, from the picture alone.
- **Mivi ad:** every product beat gets its own sound, and the score keeps pace.
- **Impact frame:** build-up, hit and tail around a single frame.
- **Textual story:** no video, just a story, narrated and scored.

### Built for the edit
- **Scene-aware sound design:** a GTA VI trailer cut, original vs. VisualMellow.
- **Add more sound:** select a range and ask for more. Nothing else moves.
- **Refine with AI:** lock the cues you like and let the AI rework the rest.
- **Parallel drafts:** five creative directions from one upload.
- **Claude + MCP:** Claude runs the pipeline and hands you the editable session in one link.

### Timeline tools
Move & trim · split & duplicate · pitch-preserving stretch · mute & lock · regenerate with rollback · fades & levels · dialogue-first ducking · stem separation of the original sound · live preview · AI re-sync · low / high thinking modes · export layers, full mix or MP4.

---

## Under the hood (product)

- **Analysis:** a multimodal LLM produces a timestamped beat sheet and decides the cues, with sliding windows for long clips and a "high thinking" pass for frame-accurate foley.
- **Generation:** specialist models for sound effects, ambience, music and narration, batched by type.
- **Mixing:** a custom DSP mixer with gain envelopes, equal-power fades, WSOLA time-stretch and priority-based ducking under dialogue.
- **Stems:** the original soundtrack is split into dialogue, music & FX, drums, bass and melodic.
- **Editor:** a browser timeline with an instant in-browser preview mix, so every drag is audible before you render.

## About this repository

A single static page with no build step and no dependencies.

```
index.html        page shell
config.js         page content (text, samples, features, video links)
assets/app.js     renders the page from config.js
assets/style.css  theme, matching the product's design tokens (auto light/dark)
assets/           favicon and social preview image
```

To view it, open `index.html` in a browser.

---

© VisualMellow
