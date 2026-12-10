---
name: Rotazioni Volley
description: The team's 5-1 playbook, printed like the line-ups page of an Italian sports daily.
colors:
  ink: "#1c2533"
  ink-secondary: "#44506a"
  muted: "#66728a"
  paper: "#ffffff"
  rule: "#dde3ea"
  tint: "#eef1f5"
  brick: "#a8474a"
  brick-ink: "#8a3a3d"
  brick-tint: "#f5ebeb"
  player-women: "#cc6489"
  player-men: "#3565b5"
  player-libero: "#eab53a"
  court-floor: "#e8edf3"
  court-front: "#dbe3ec"
  court-opponent: "#f3f6f9"
  court-line: "#6d7c93"
  legal-green: "#178a4a"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1.05
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.45
  body-small:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.3
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1
rounded:
  xs: "2px"
  sm: "3px"
  md: "4px"
  full: "50%"
spacing:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "14px"
components:
  masthead:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.headline}"
    padding: "6px 12px"
  button-primary:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.paper}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "13px"
  button-primary-disabled:
    backgroundColor: "{colors.rule}"
    textColor: "{colors.muted}"
  button-play:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    width: "48px"
  tab:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "6px 2px 5px"
  tab-active:
    textColor: "{colors.ink}"
  rotation-numeral:
    textColor: "{colors.muted}"
    typography: "{typography.display}"
    rounded: "{rounded.sm}"
  rotation-numeral-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  phase-button:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    padding: "9px 1px"
  phase-button-played:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
  phase-button-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  masthead-toggle:
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    height: "34px"
  masthead-toggle-on:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  choice-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "11px 12px"
  choice-button-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  badge-new:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.paper}"
    rounded: "{rounded.xs}"
    padding: "3px 5px 2px"
  new-rule-callout:
    backgroundColor: "{colors.brick-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 10px"
  player-disc:
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    size: "32px"
---

# Design System: Rotazioni Volley

## Overview

**Creative North Star: "The Monday Line-ups Page"**

Every rotation is printed the way an Italian sports daily prints the "formazioni": white paper, a navy-black masthead band, condensed uppercase headlines, a flat court diagram with numbered discs, and a single caption under it. The page is read at a glance in a gym, by players up to fifty, often from arm's length; density is high but there is always one obvious thing to read.

The system is flat, printed and quiet. Ink does the structure (masthead, rules, selected states); one muted brick red marks progress and the user's own place, and nothing else. Colour on the court belongs to the players, not to the interface. The world explicitly refuses the dark app dashboard: no pills, no glowing accents, no gradients, no cards floating on shadows.

**Key Characteristics:**
- White paper, navy-black ink, one brick accent used sparingly.
- Barlow Condensed uppercase for every heading and label; Barlow for running text.
- Underlines and hairline rules instead of boxes; selection is solid ink fill.
- Pale blue-grey court with numbered player discs coloured by sex and role.
- One on-court text form: condensed caps with a white halo.
- Single column, phone first, the court fills the remaining viewport height.

## Colors

Newsprint neutrals in cool blue-grey, one brick accent, and three player colours that carry meaning on the court.

### Primary
- **Masthead Ink** (ink): the masthead band, body text, the bottom rule under the section tabs, selected rotation numeral, current phase, selected dialog choices, the net, arrows, and the fill of the user's own disc.
- **Brick** (brick): the accent. Scrub-bar progress and thumb, play button, active tab and case underlines, played-phase marks, net tape, block-hands bar on the court, NUOVA badge, the ring around the TU disc, focus outline, text selection, the confirm button.
- **Deep Brick** (brick-ink): links in body copy only, where brick itself would be too light on white.
- **Brick Wash** (brick-tint): background of the callout that flags a new rule.

### Secondary
- **Women Pink** (player-women), **Men Blue** (player-men), **Libero Yellow** (player-libero): player disc fills, used on the court, in the legend and in the role dialog. Libero discs take ink text, the others white.

### Neutral
- **Paper** (paper): page, dialog body, halo behind on-court text, disc strokes.
- **Secondary Ink** (ink-secondary): captions' second line, notes, inactive phase labels, figure captions.
- **Muted** (muted): inactive tabs and rotation numerals, hints, sources. RETE and AVVERSARI use the on-court tag form, smaller, in ink2.
- **Hairline** (rule): dividers between phases, case-row top rule, scrub-bar empty track, choice-button borders, disabled fill.
- **Tint** (tint): played-phase background.
- **Court Floor / Front Zone / Opponent Half / Court Line** (court-floor, court-front, court-opponent, court-line): the half-court diagram; the front zone is one step darker than the back, the opponent half lighter still.
- **Legal Green** (legal-green): the "legal" state in overlap checks and fault examples; brick marks the illegal state.

### Named Rules
**The One Brick Rule.** Brick is reserved for the list above. It never fills a surface larger than a button, never colours a heading, and never appears as a glow.

**The Players Own the Colour Rule.** Pink, blue and yellow exist only on player discs and their legend. Interface chrome never borrows them.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif), weights 600/700/800, self-hosted
**Body Font:** Barlow (with system-ui, sans-serif), weights 400/600/700, self-hosted

**Character:** a sports-page pairing: condensed heavy caps for headlines, labels and numerals, a plain grotesque for the sentences under them. Numerals are tabular throughout.

### Hierarchy
- **Display** (800, 28px, 1): rotation numerals P1 to P6.
- **Headline** (800, 22 to 26px, 1 to 1.05, uppercase): masthead title (22px), page headings on Falli and Regole (26px), dialog title (24px).
- **Title** (700, 18 to 19px, 1.1, uppercase): caption headline under the court, section subheads, confirm button.
- **Body** (400, 16px, 1.45; notes at 15px): explanatory text, dialog choices at 600.
- **Body Small** (400, 13px, 1.3): caption second line, hints, figure captions, sources.
- **Label** (700, 13 to 16px, 1, uppercase): section tabs, phase buttons, case row, disclosure summaries.

### Named Rules
**The Condensed Caps Rule.** Every heading, label, tab, button caption and numeral is Barlow Condensed uppercase. Barlow is for sentences only.

**The Headline and Standfirst Rule.** A caption is one uppercase headline plus at most one smaller sentence. Never a paragraph under the court.

**The No Abbreviations Rule.** Labels are written in full words; short words beat sentences, but nothing is truncated into codes beyond the volleyball terms the legend defines (PAL, P4, C, OP, L, TU).

## Layout

Single column, max 480px, 12px side gutter, centred. The rotation screen is exactly one viewport tall (100dvh) and flexes vertically: masthead band (full bleed, safe-area aware), section tabs, a six-column row of rotation numerals, the court taking all remaining height, caption, scrub bar, optional case row, then phase buttons with the play button. Gaps are tight (4 to 8px); article content below the fold opens up to 14 to 20px between blocks. Falli and Regole are scrolling article pages in the same column, with two-up figure grids for fault examples.

## Elevation & Depth

Flat. Depth comes from ink fill and hairline rules, not shadows. The only shadows are functional: the modal role dialog (lifted over a dark backdrop) and a small drop under the scrub-bar thumb so it reads as draggable.

### Named Rules
**The Printed Page Rule.** Nothing on the page floats. If a new surface needs separation, use a 1px ink or hairline rule, or ink fill for selection.

## Shapes

Nearly square. Corners are 2 to 4px on every rectangle (badge 2px, buttons and numerals 3px, toggles and dialog 4px). Circles are reserved for player discs and the ball. Active states are expressed as underlines (3px on tabs, 2px on cases) or an inset 3px brick bottom bar on played phases, never as pills.

## Components

### Masthead
Navy-black full-bleed band with the title in condensed 800 caps and the club line beneath in Barlow 600 12px. The L and TU toggles sit at the right: 34px tall, 2px translucent white border; when on they invert to a white fill with ink text.

### Navigation (section tabs)
Five condensed uppercase tabs spread across a 1px ink baseline. Inactive in muted, active in ink with a 3px brick underline that overlaps the baseline.

### Rotation numerals
Six large condensed numerals in a grid. Inactive in muted on paper; the current rotation is a solid ink block with white numeral.

### Court (signature)
SVG half-court: floor in court-floor, front zone in court-front, court-line outline and attack line, an ink net with a brick tape, faint ink zone numbers at 12% opacity. The opponent half appears above in court-opponent when needed. Players are 6.2-unit discs with a white stroke; the user's disc is ink with a brick ring. Movement arrows are dashed ink with a fade-in. The block is a short brick bar above the net. All on-court words use the one text form: Barlow Condensed 800 caps, ink fill, white halo stroke.

### Caption
Left aligned, uppercase title-size headline plus one 13px secondary line, fixed minimum height so the layout does not jump during animation.

### Scrub bar and phases
A 4px track filled brick up to the current point over hairline grey, with a 30x22 brick thumb carrying a white double chevron. Phase buttons are a segmented strip in a 1px ink frame: played phases get tint plus a brick bottom bar, the current one is solid ink. The play button is a 48px brick square beside it.

### Buttons
- **Shape:** squared (3px).
- **Primary:** brick fill, white condensed 800 caps, full width in the dialog. Disabled falls back to hairline fill with muted text.
- **Choice:** paper with a hairline border, Barlow 600; selected inverts to ink.
- **Text link button:** secondary ink, underlined, Barlow 600.
- **Focus:** 2px brick outline, 2px offset, on every control.

### Badge and new-rule callout
NUOVA badge: brick fill, white condensed caps 12px, 2px corners. New rules sit in a brick-wash block with 3px corners.

### Legend discs
32px circles in the player colours with condensed 800 labels; the TU disc is ink with a 2px brick ring.

## Do's and Don'ts

### Do:
- **Do** keep the page white with ink structure and brick as the only accent.
- **Do** write every heading, label and on-court word in Barlow Condensed uppercase.
- **Do** mark the active item with an underline or a solid ink block.
- **Do** keep the court filling the remaining viewport height on the rotation screen, with no scrolling above the controls.
- **Do** keep touch targets at least 34px tall and text at least 13px.

### Don't:
- **Don't** build a dark dashboard, rounded pills, glows or gradients on controls.
- **Don't** use pink, blue or yellow outside player discs and their legend.
- **Don't** add shadows to cards or sections; the dialog and scrub thumb are the only lifted elements.
- **Don't** add a second on-court text style or abbreviate labels beyond the legend's role codes.
- **Don't** add a logo or crest; the system currently has none.
