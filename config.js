/*
 * VisualMellow demo site — EVERYTHING you might want to change is in this file.
 *
 * Video fields accept a Google Drive share link (file must be "Anyone with the link → Viewer"),
 * a YouTube link, or a path to a video file inside this site (e.g. "videos/clip.mp4").
 * Add or remove items by copying / deleting objects in the arrays. No build step: save and reload.
 */
window.DEMO_CONFIG = {
  site: {
    title: "VisualMellow — Demo",
    description: "AI sound design for video: from a silent cut to a finished, editable soundtrack.",
    /** Where "Try it" buttons go. */
    appUrl: "https://visualmellow.me/editor",
    /** Optional second button in the header/footer. Set to null to hide. */
    contactUrl: null,
    contactLabel: "Get in touch",
  },

  hero: {
    eyebrow: "Product demo",
    lead: "Silent cut in.",
    em: "Finished soundtrack out.",
    sub: "VisualMellow watches your footage, places every sound, and hands you a timeline you can still edit.",
    facts: ["Timed to the picture", "Every layer editable", "Original sound → stems", "5 drafts at once"],
    primary: "Try it on your clip",
    secondary: "Watch the demo",
  },

  workflow: {
    eyebrow: "The whole workflow",
    lead: "One clip,",
    em: "start to finish",
    sub: "Upload → direct → generate → edit → export. One take.",
    video: "https://drive.google.com/file/d/1yzTfx5mbERh8D3K7rsWeusth8HRwXaqn/view?usp=sharing",
    steps: [
      { title: "Upload & direct", line: "Drop a clip. Add a one-line director's note." },
      { title: "It watches", line: "Beat sheet, mood and sound palette — all editable." },
      { title: "It decides", line: "Timed cues for SFX, ambience, music, narration." },
      { title: "It mixes", line: "Natural fades, dialogue ducking, mastered finish." },
      { title: "You finish", line: "Tweak any cue. Export the mix or the MP4." },
    ],
  },

  why: {
    eyebrow: "Why editors like it",
    lead: "Not a flat file.",
    em: "A real session.",
    items: [
      { icon: "layers", title: "Layers, not a bounce", line: "Change one footstep without touching the score." },
      { icon: "clock", title: "On the frame", line: "Hits land on the cut, not near it." },
      { icon: "ear", title: "Instant preview", line: "Hear every drag before you render." },
      { icon: "wave", title: "Original sound kept", line: "Split into dialogue, music & FX, drums, bass, melodic." },
      { icon: "wand", title: "AI where you point", line: "Ask for more — or a fix — on any range." },
      { icon: "branch", title: "Drafts in parallel", line: "Five directions, one upload." },
    ],
  },

  samples: {
    eyebrow: "Samples",
    lead: "Real footage,",
    em: "scored by VisualMellow",
    items: [
      {
        tag: "Commercial",
        title: "Coca-Cola ad",
        line: "Foley, ambience and music — from the picture alone.",
        generated: "https://drive.google.com/file/d/1ncIQH5FH9Z5aoDuiB4OSpuB6jVDT8iJM/view?usp=sharing",
        original: "https://www.youtube.com/watch?v=0Ab-F7Y3IXc",
      },
      {
        tag: "Commercial",
        title: "Mivi ad",
        line: "Every product beat sound-designed; the score keeps pace.",
        generated: "https://drive.google.com/file/d/1xQ29enMSjt3HIqPq_PWGe1L2-63meaA-/view?usp=sharing",
        original: "https://www.youtube.com/watch?v=vTiOX7R1gcE",
      },
      {
        tag: "Action",
        title: "Impact frame",
        line: "Build-up, hit and tail around a single frame.",
        generated: "https://drive.google.com/file/d/1-NIRIWiTBzYdh-_HdOLuo8zqIeAZG4DF/view?usp=sharing",
      },
      {
        tag: "Text to soundscape",
        title: "Textual story",
        line: "No video. Just a story — narrated and scored.",
        generated: "https://drive.google.com/file/d/1_0Wx9hISCx1S4uhLfl5B2KGb_iaYhYf_/view?usp=sharing",
      },
    ],
  },

  features: {
    eyebrow: "Built for the edit",
    lead: "The moments",
    em: "editors hit daily",
    items: [
      {
        eyebrow: "Scene-aware sound design",
        title: "It hears what it sees.",
        whenYouThink: "This cut is silent and it's due tonight.",
        line: "GTA VI trailer cut — original vs VisualMellow.",
        original: "https://drive.google.com/file/d/130H0cJQCalY76Iw_Ndm4LRfdXmf5Nk4I/view?usp=sharing",
        generated: "https://drive.google.com/file/d/1uGQdf8w26mDuCTLjakdntfEDpsPqvPMp/view?usp=sharing",
      },
      {
        eyebrow: "Add more sound",
        title: "Feels thin? Point at it.",
        whenYouThink: "It feels empty right here.",
        line: "Select a range, ask for more. Nothing else moves.",
        video: "https://drive.google.com/file/d/1wb7s1sfOvmsCJtuaR4FN6x4xx2yV8lbh/view?usp=sharing",
      },
      {
        eyebrow: "Refine with AI",
        title: "Fix what's off. Keep what's right.",
        whenYouThink: "Something's wrong here — but don't touch that part.",
        line: "Lock the cues you love; AI reworks the rest.",
        video: "https://drive.google.com/file/d/1MtxH0aW23rD-Jn6dqbi9vUjQyL_6k0qG/view?usp=sharing",
      },
      {
        eyebrow: "Parallel drafts",
        title: "Five takes. One upload.",
        whenYouThink: "Thriller or comedy? I want to hear both.",
        line: "Own prompt, own thinking mode — all at once.",
        video: "https://drive.google.com/file/d/123oQafep4unfqCLiY3j29JsxkOUMh0zP/view?usp=sharing",
      },
      {
        eyebrow: "Claude + MCP",
        title: "Claude builds it. You finish it.",
        whenYouThink: "Just get me a first pass.",
        line: "Claude runs the pipeline and hands you the edit in one link.",
        video: "https://drive.google.com/file/d/1hZUzLLb4XGtQU574afuax4VpSS3u1mIG/view?usp=sharing",
      },
    ],
  },

  tools: {
    eyebrow: "On the timeline",
    lead: "Every tool,",
    em: "one line each",
    items: [
      { icon: "move", title: "Move & trim", line: "Drag, nudge, trim either edge." },
      { icon: "scissors", title: "Split & duplicate", line: "Cut at the playhead, copy with audio." },
      { icon: "clock", title: "Stretch, same pitch", line: "Longer cue, same sound." },
      { icon: "lock", title: "Mute & lock", line: "Silence it, or lock it from AI." },
      { icon: "refresh", title: "Regenerate", line: "New take — roll back anytime." },
      { icon: "sliders", title: "Fades & levels", line: "Natural fades, per-cue levels." },
      { icon: "ear", title: "Dialogue first", line: "Everything ducks for the voice." },
      { icon: "wave", title: "Stems", line: "Keep the dialogue, swap the rest." },
      { icon: "sparkles", title: "Live preview", line: "Hear it as you drag." },
      { icon: "target", title: "AI sync", line: "Re-time every cue in one click." },
      { icon: "brain", title: "Low / High thinking", line: "Quick pass or frame-by-frame foley." },
      { icon: "download", title: "Export", line: "Layers, full mix, or MP4." },
    ],
  },

  cta: {
    lead: "Your footage deserves",
    em: "its own sound.",
    sub: "Bring a clip. Leave with a soundtrack you can still edit.",
    button: "Open VisualMellow",
  },

  footer: "© VisualMellow",
};
