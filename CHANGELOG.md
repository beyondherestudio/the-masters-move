# The Master’s Move

## v0.1.0 — Go Foundation

**Go Foundation** completes the first prototype milestone of The Master’s Move by Beyond Here Studio.

[Play in your browser](https://beyondherestudio.github.io/the-masters-move/?lang=en) · [ไทย](https://beyondherestudio.github.io/the-masters-move/?lang=th) · [日本語](https://beyondherestudio.github.io/the-masters-move/?lang=ja) · [简体中文](https://beyondherestudio.github.io/the-masters-move/?lang=zh) · [한국어](https://beyondherestudio.github.io/the-masters-move/?lang=ko)

### What you can play
- Start a 9-line game, share a device with a friend, play either color against Basic AI, or watch two AI opponents.
- Use captures, simple ko, suicide prevention, passing and resignation. Choose unlimited time, absolute time, Japanese byō-yomi, Canadian overtime or Fischer increments.
- Review Japanese territory or Chinese area scoring with adjustable komi. Mark dead groups, seki and neutral regions manually.
- Save SGF files and review 9-, 13- and 19-line records. Jump to a move and edit a copy without changing the original.

### Changes since v0.0.8
- Separated rules and scoring from the interface and expanded automated regression tests.
- Fixed restoring an editable position after undo, saving komi on an opening resignation, and restarting the AI delay when switching languages.
- Added checks for malformed SGF settings.

### Prototype scope
New games use the 9-line board. SGF review follows the main line. Basic AI uses fixed heuristics. The trainable apprentice is planned for a later milestone.

*Every move begins with a lesson.*
