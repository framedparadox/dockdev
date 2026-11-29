---
name: dockdev
description: An Apple software product page for a Windows dock of offline developer tools.
colors:
  action: "#0071e3"
  link: "#0066cc"
  action-on-black: "#2997ff"
  dock-select: "#0a84ff"
  canvas: "#f5f5f7"
  paper: "#ffffff"
  ink: "#1d1d1f"
  muted: "#6e6e73"
  hairline: "#d2d2d7"
  black: "#000000"
  muted-on-black: "#a1a1a6"
  dock: "#1c1c1e"
  danger: "#9b1c1c"
  nav-frost: "rgba(245, 245, 247, 0.72)"
typography:
  display:
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  headline:
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.47059
    letterSpacing: "-0.022em"
  label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.47059
    letterSpacing: "-0.01em"
rounded:
  pill: "980px"
  window: "18px"
  control: "12px"
  tight: "8px"
  tip: "6px"
  square: "0px"
spacing:
  tight: "8px"
  row: "18px"
  stack: "28px"
  block: "36px"
  split: "48px"
  chapter: "clamp(72px, 10vw, 112px)"
  gutter: "40px"
  gutter-compact: "32px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "8px 22px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.link}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "8px 22px"
    height: "44px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.link}"
    padding: "0"
    height: "44px"
  button-quiet-on-black:
    backgroundColor: "transparent"
    textColor: "{colors.action-on-black}"
    padding: "0"
    height: "44px"
  nav-bar:
    backgroundColor: "{colors.nav-frost}"
    textColor: "{colors.ink}"
    height: "48px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
    height: "32px"
  nav-link-current:
    backgroundColor: "transparent"
    textColor: "{colors.link}"
    rounded: "{rounded.pill}"
    padding: "6px 10px"
    height: "32px"
  nav-download:
    backgroundColor: "{colors.action}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
    height: "32px"
  nav-download-hover:
    backgroundColor: "{colors.link}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
    height: "32px"
  field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
    height: "44px"
  code-sample:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
  fact-row:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.square}"
    padding: "18px 28px 18px 0"
  disclosure:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "18px 28px 18px 0"
  window:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.window}"
  dock-strip:
    backgroundColor: "{colors.dock}"
    textColor: "{colors.paper}"
    rounded: "{rounded.window}"
    padding: "28px 12px 10px"
---

# Design System: dockdev

## Overview

**Creative North Star: "The Apple Product Page"**

dockdev’s site is an Apple software product page. The canvas is a cool light gray, the type is the system San Francisco stack, and a single blue carries every action. Chapters are wide and quiet. A full-bleed black band is the inversion, used when the page states the promise. Pictured windows float on a soft shadow with the corner radius of a desktop window. Navigation, buttons, fields, and lists sit flat.

Density stays editorial. A headline opens the section, a gray lead explains it, and repeated facts fall into hairline rows. The dock is the dense object on the page: a dark strip of the product’s own tools, with pointer-distance magnification. The same world covers the home page and the reading pages (changelog, feedback, apps, questions, about, privacy). Reading pages center the title, then return to the column. Feedback is the only form. Black is a chapter inside the light page.

The wordmark is the lowercase product name, dockdev, beside the 22px mark.

**Key Characteristics:**

- Cool light canvas, near-black ink, and one action blue
- System San Francisco for display and text, system mono for samples
- Pill actions, 18px window corners, and 12px fields
- Hairline rows for tools, facts, questions, releases, and apps
- Frosted 48px navigation with Download kept as a blue pill
- Soft shadow only under a pictured window or the dock
- Full-bleed black chapters, with links shifted to the lighter blue
- Two weights: regular and semibold

## Colors

A light product page: cool gray canvas, near-black ink, one blue, and a black chapter when the page inverts. Text on a black chapter uses Studio Canvas.

### Primary

- **Action Blue** (#0071e3): the filled Download control, the 2px focus ring, text selection, and the text caret.
- **Link Blue** (#0066cc): text links on the canvas, the current navigation item, names in a hovered or selected tool row, and the hover fill of a filled action.
- **Black-chapter Blue** (#2997ff): links and quiet actions on a black chapter.
- **Dock Blue** (#0a84ff): the 2px selection pip under the active tool in the dock.

### Tertiary

- **Form Red** (#9b1c1c): the border of an invalid feedback field, and the error status under that form.

### Neutral

- **Studio Canvas** (#f5f5f7): the page background, the theme color, and the primary text on a black chapter.
- **Paper** (#ffffff): field fill, code-sample fill, and the label on a blue action. Text selection uses this on Action Blue.
- **Ink** (#1d1d1f): body text, headlines, the wordmark, and dockdev’s column in a comparison.
- **Secondary Graphite** (#6e6e73): leads, captions, placeholders, the other comparison column, footer links, and secondary lines in a list.
- **Spec Line** (#d2d2d7): the 1px divider on rows, fields, code, the footer, and the split between install columns.
- **Chapter Black** (#000000): the full-bleed inverted chapter.
- **Graphite on Black** (#a1a1a6): secondary text on a black chapter.
- **Dock Graphite** (#1c1c1e): the interactive dock strip.
- **Frosted Canvas** (rgba(245, 245, 247, 0.72)): the sticky navigation fill, Studio Canvas at 72% over a 20px blur saturated to 180%.

**The One Blue Rule.** Action Blue is the only filled accent. It fills the primary action, the focus ring, the text selection, and the caret. Links on the canvas, the current navigation item, and the hover fill of a primary action use Link Blue. Links on a black chapter use Black-chapter Blue. Dock Blue is the selection pip inside the dock and does not appear anywhere else.

## Typography

**Display Font:** San Francisco Display, from the system (`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif`)

**Body Font:** San Francisco Text, from the system (`-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif`)

**Mono Font:** system mono (`ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`)

**Character:** One neo-grotesk family in two system cuts, with tight negative tracking and only two weights. Samples drop to mono and reset tracking to zero. The page does not load a webfont.

### Hierarchy

- **Display** (semibold, `clamp(2.5rem, 6vw, 5rem)`, line-height 1.15, tracking -0.035em): the hero and every page title. The hero headline stops at 12em and centers. Page titles center.
- **Headline** (semibold, `clamp(2rem, 4vw, 3rem)`, line-height 1.2, tracking -0.03em): a home-chapter title, held to about 16 characters.
- **Title** (semibold, 28px, line-height 1.2, tracking -0.03em): the tool readout, an install column, and an app group. A group inside a chapter (tool group, release section) steps down to 21px semibold. A release title uses `clamp(1.75rem, 3vw, 2.4rem)`.
- **Body** (regular, 17px, line-height 1.47059, tracking -0.022em): paragraphs, filled actions, and quiet links. A page lead is 21px, line-height 1.38, tracking -0.016em, and drops to 19px below 900px. A chapter intro is 19px, line-height 1.42, and stops near 42 characters. Comparison cells, facts, specs, and app descriptions are 15px. Long reading (privacy, about, answers, release notes) stops at 68 characters.
- **Label** (semibold, 14px, tracking -0.01em): footer column titles. Form labels and comparison headers are the same size and weight and inherit body tracking. Navigation links, captions, the version line, and footer links are regular at 14px. Legal text and dock tooltips are 12px. Version numbers use tabular figures.

**The System Face Rule.** The page requests San Francisco from the system and does not load a webfont. Headlines use the display stack. Body, navigation, actions, and fields use the text stack. Samples use the mono stack, with tracking set to zero.

**The Two Weights Rule.** Type is regular (400) or semibold (600). Semibold is for headlines, the wordmark, footer column titles, form labels, and the name in a row. Body, leads, and actions stay regular.

**The Open on the Headline Rule.** A page and a chapter start on the headline. The lead or intro follows in Secondary Graphite. A small label does not sit above the headline.

## Layout

The page is a centered column on a full-bleed canvas. Prose and a chapter statement use a column that stops at 980px. The feedback form sits in that column and stops at 640px. Navigation, the footer, the comparison, the tool catalog, the install split, and the spec list use a column that stops at 1120px. The page inset is 40px, and 32px below 560px. The navigation’s own inset is 32px at every width. Long reading stops at 68 characters. A chapter intro stops near 42 characters, and the hero lead stops near 34em.

Home chapters stack with `clamp(72px, 10vw, 112px)` of vertical padding. An inner page opens with 56px above a centered title and closes with that same chapter padding. The navigation is sticky and 48px tall. Below a headline, the lead sits 18px down. Blocks of facts, the dock, and the form open after 28px to 36px. Two-column splits (install, specs, about) use a 48px gap.

Below 900px, every multi-column grid becomes one column, the navigation collapses behind a Menu control, comparison headers hide and each cell names itself, dock tooltips hide, and the lead drops to 19px. Below 560px the hero actions stack and the inset tightens to 32px. In print, navigation, hero actions, the form actions, the dock, and search hide; the black chapter prints as white with black text; links underline.

**The Two Columns Rule.** Prose uses the 980px column. The feedback form sits in that column and stops at 640px. Navigation, footer, comparison, catalog, install, and specs use the 1120px column. Long reading stops at 68 characters.

## Elevation & Depth

Chrome is flat. Depth comes from a frosted navigation bar, a full-bleed black chapter, and a soft shadow under pictured windows and the dock. Buttons, fields, and rows do not lift on hover.

The navigation fill is Frosted Canvas with `saturate(180%) blur(20px)` and a 1px bottom line at 8% black. It has no shadow.

### Shadow Vocabulary

- **Window** (`box-shadow: 0 22px 50px rgba(0, 0, 0, 0.16), 0 2px 8px rgba(0, 0, 0, 0.06)`): product screenshots.
- **Dock photograph** (`box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.08)`): the picture of the real strip.
- **Dock strip** (`box-shadow: 0 16px 36px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.2)`): the interactive dock.

**The Flat Chrome Rule.** Buttons, fields, the navigation, and list rows do not cast shadows. A shadow is reserved for a pictured window and the dock.

**The Black Chapter Rule.** A black chapter is a full-bleed band of Chapter Black. Primary text is Studio Canvas, secondary text is Graphite on Black, and links are Black-chapter Blue.

## Shapes

Actions and desktop navigation links are pills. Fields, code samples, search, and dock tiles use a 12px corner. Pictured windows and the dock’s outer shell use an 18px corner. Dock tooltips use a 6px corner. The skip link, the Menu control, and navigation links in the collapsed menu use an 8px corner. List rows, chapters, and the page itself are square.

**The Three Corners Rule.** An action or a desktop navigation link is a pill (980px). A field, a code sample, and a dock tile use 12px. A pictured window and the dock shell use 18px. A list row is square. Collapsed navigation links use 8px and stretch to the row.

## Components

### Buttons

Filled actions are quiet pills: regular 17px type, 8px 22px padding, a 44px minimum height, Action Blue with a Paper label. Hover fills with Link Blue. Focus shows a 2px Action Blue ring, 3px outside the control. There is no shadow and no arrow.

The second action is a quiet link, not a second pill. It is regular 17px, Link Blue, transparent, with a 44px hit area and an underline on hover. On a black chapter the same control uses Black-chapter Blue.

The Download pill in the navigation is the same blue, drawn smaller: 14px type, 6px 14px padding, 32px minimum on desktop, 44px once the menu collapses.

### Navigation

The bar is sticky, 48px, Frosted Canvas, with the lowercase wordmark at 19px semibold and a 22px mark. Desktop links are regular 14px, Ink, pill-shaped, and 32px tall. Hover and the current page turn the label Link Blue and add no background. Download sits at the end of the row.

Below 900px the links hide behind a Menu control (44px, 8px corners). Open links stack, each 44px tall with 8px corners. A skip link sits off-screen until focused: Ink fill, Paper text, 8px corners.

### Inputs / Fields

Text fields, the tool search, the select, and the textarea share one field: Paper fill, 1px Spec Line, 12px corners, 10px 14px padding, Ink text, a 44px minimum height. Placeholders are Secondary Graphite. Focus keeps the 2px Action Blue ring and turns the border Action Blue, with the ring flush to the field. An invalid field turns that border Form Red. The textarea starts at 140px and grows vertically. The select draws its own 6px chevron and keeps 36px of trailing padding. The error status under the form is 15px Form Red.

### Cards / Containers

The page has no content cards. A pictured window is a photograph with 18px corners and the window shadow. Its caption is 14px Secondary Graphite, 14px under the image. The install split is two columns of type divided by a Spec Line, not two cards. On a narrow viewport that line moves from the left edge of the second column to the top of it.

### Hairline lists

Tools, facts, specs, releases, apps, paths, and link lists are rows on a 1px Spec Line. A row has no fill and no radius. The name is semibold Ink; the description is Secondary Graphite at 14px or 15px. A selected or hovered tool name turns Link Blue. Facts use 18px of vertical padding. App rows place the links on the trailing edge, and those links drop under the description below 900px. In a comparison, the dockdev column is Ink and the other column is Secondary Graphite, in a three-column grid (1.15fr, 1fr, 1fr) with 28px gaps.

**The Hairline List Rule.** Tools, facts, specs, questions, releases, apps, and link lists are rows separated by a 1px Spec Line. They are not cards, and they do not each carry an icon.

### Questions

A question is a disclosure on the same hairline. The summary is semibold, 18px of vertical padding, with a 8px chevron drawn from two 1.5px Ink borders. Open, the chevron turns up and the answer sits below in Secondary Graphite, held to 68 characters.

### Samples

A sample is a Paper block with a 1px Spec Line, 12px corners, and 14px 16px padding. Type is 13px system mono, line-height 1.45, tracking zero, Ink. The caption under a pair is 13px Secondary Graphite.

### Dock

The strip is Dock Graphite, 18px corners, the dock-strip shadow, and a row of 46px tiles on a 2px gap. Tiles are square to the touch and 12px in the corner. The selected tile washes white at 14% and shows a Dock Blue pip (2px tall, inset 14px, 4px from the bottom). Hovering a tile reveals a tooltip: Ink at 92% opacity, Paper text, 12px, 6px corners, 6px 8px padding. A 1px white rule at 22% separates the tools from settings.

Magnification follows the pointer. A tile scales by `1 + 0.55 × influence`, where influence falls from 1 to 0 across 110px of horizontal distance, so the nearest tile reaches 1.55. The scale origin is the bottom center. The background wash eases over 160ms on `cubic-bezier(0.16, 1, 0.3, 1)`. Reduced motion removes the transition and the scaling. Tooltips hide below 900px.

## Do's and Don'ts

### Do:

- Do set the page background to Studio Canvas (#f5f5f7) and the text to Ink (#1d1d1f), in the system San Francisco stack.
- Do use Action Blue (#0071e3) for a filled action, the 2px focus ring at a 3px offset, text selection, and the caret.
- Do use Link Blue (#0066cc) for links on the canvas, the current navigation item, and the hover fill of a filled action.
- Do use Black-chapter Blue (#2997ff) for links on Chapter Black.
- Do separate repeated rows with a 1px Spec Line (#d2d2d7).
- Do round an action to a pill (980px), a field and a code block to 12px, and a pictured window and the dock shell to 18px.
- Do keep a filled action, a field, the wordmark, and a collapsed navigation row at least 44px tall.
- Do turn off dock magnification and smooth scrolling when the visitor prefers reduced motion.

### Don't:

- Don't introduce a second accent hue, a gradient fill, or a dark theme. Chapter Black is a full-bleed band inside the light page.
- Don't put a shadow on a button, a field, the navigation, or a list row.
- Don't lay tools or features out as a grid of equal cards with an icon in each one. The dock is the only row of icons.
- Don't load a webfont over the system San Francisco stack.
- Don't inset or round a black chapter.
- Don't use Form Red (#9b1c1c) outside an invalid feedback field or that form's error status.
