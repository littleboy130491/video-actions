# Project knowledge: Imajiner Video

Mirror of the claude.ai Project **"Imajiner Video"** knowledge, moved into this repo on 2026-12-03 so the repo is the single source of truth. The Project now only holds a short pointer that tells Claude to sync with this repo before starting any video.

Paths inside these docs still say `claude/<name>.md` (their old location in the Project). Map them to this folder:

| Old path in docs | File here |
|---|---|
| `claude/workflow-figma-first.md` | `workflow-figma-first.md` **(takes precedence on Figma rules, overrides `AGENTS.md` rule 1)** |
| `claude/playbook-video-timelapse.md` | `playbook-video-timelapse.md` |
| `claude/playbook-sumber-url-live.md` | `playbook-sumber-url-live.md` |
| `claude/standar-minimum-video.md` | `standar-minimum-video.md` (quality floor + per-project improvement log) |
| `claude/pelajaran-kisai-art-led.md` | `pelajaran-kisai-art-led.md` |
| `claude/konsep-girder-before-after.md` | `konsep-girder-before-after.md` |
| `claude/research-engaging-motion-video.md` | `research-engaging-motion-video.md` |
| `Tentang Imajiner` | `tentang-imajiner.md` |
| Logo files | `brand/` (Imajiner's own logos, not client assets) |

## Read order before a new video

1. `../../AGENTS.md`, then `workflow-figma-first.md` (newer rules win over AGENTS.md rule 1).
2. `standar-minimum-video.md` (minimum bar, known gaps, set an improvement target in SPEC).
3. `playbook-video-timelapse.md` (+ `playbook-sumber-url-live.md` if the source is a live URL).
4. `pelajaran-kisai-art-led.md` when the client has strong artwork/photos.
   `pelajaran-sharprindo-figma-motion.md` for any Figma-motion project (API recipes, gotchas, owner rules on timelapse build and detail dives); reuse `../../templates/figma/motion-helpers.js`.
5. `../lessons.md` and `../review-checklist.md`.

## Keeping this folder current

After each finished project, append its row to the log in `standar-minimum-video.md` section 5 and put new lessons in the relevant doc, via a PR to this repo.
