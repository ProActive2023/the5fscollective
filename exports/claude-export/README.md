# Claude Export Bundle

This directory contains Claude-ready system-prompt material for projects under
the `ProActive2023` account. It is split into **two cleanly separated tracks**
so nothing is misrepresented.

| Track | File | Status | What it is |
|-------|------|--------|-----------|
| **5FS** | [`5fs/5FS_SYSTEM_PROMPT.md`](5fs/5FS_SYSTEM_PROMPT.md) | ✅ **Ready to use** | A complete, paste-ready system prompt for a *5Fs Collective brand assistant*, built from the real content in **this** repo. |
| **5FS** | [`5fs/brand-voice.md`](5fs/brand-voice.md) | ✅ Ready to use | Distilled brand-voice reference (vocabulary, tone, do/don't) extracted from the real onboarding emails and launch calendar. |
| **OpenClaw** | [`openclaw/OPENCLAW_SYSTEM_PROMPT.scaffold.md`](openclaw/OPENCLAW_SYSTEM_PROMPT.scaffold.md) | ⛔ **Placeholder** | An honest scaffold. The OpenClaw agent system (SOUL/IDENTITY/MEMORY/skills) is **not in this repo** and could not be exported. |

## Important honesty note

The OpenClaw agent-system source (`SOUL.md`, `IDENTITY.md`, `MEMORY.md`, skills,
intelligence layer) lives in a **separate, private repo: `ProActive2023/OpenClaw`**,
which is **not accessible** from the session that produced this bundle (scoped to
`ProActive2023/the5fscollective`). Earlier in that session, intermediate messages
claimed an OpenClaw export had been produced — **it had not**, and no such files
ever existed on disk. This bundle does not reproduce that error: the OpenClaw track
is a clearly-labeled placeholder, **not** a finished prompt dressed up from 5FS
marketing copy.

## How this was decided

The approach was chosen via a structured multi-agent debate (pragmatist vs. purist):
- **Agreed rule:** never fabricate an OpenClaw system prompt out of 5FS content.
- **Synthesis:** ship the genuinely-usable 5FS bundle now (real content, real value),
  and provide an honest OpenClaw scaffold with exact slot-in instructions for when
  that repo is in scope.

## Completing the OpenClaw track

See [`openclaw/OPENCLAW_SYSTEM_PROMPT.scaffold.md`](openclaw/OPENCLAW_SYSTEM_PROMPT.scaffold.md)
for step-by-step instructions. In short: get a Claude Code session scoped to
`ProActive2023/OpenClaw`, then map each source file into the marked sections.

## Provenance

Every claim in the 5FS track is traceable to a source file in this repo — see
[`MANIFEST.md`](MANIFEST.md).
