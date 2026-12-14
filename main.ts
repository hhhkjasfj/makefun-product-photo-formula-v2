// The Product Photo Prompt Formula
// make.fun bounty: u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b
//
// One fill-in prompt that keeps a whole product series visually identical.
// The formula locks five slots — ANGLE, LENS, LIGHT, BACKGROUND, STYLE —
// and freezes every word around them. To shoot a new product in the same
// series, swap only the [PRODUCT] value and, if needed, the BACKGROUND
// color; never reword the fixed clauses, or the series stops matching.
//
// Slot guide:
//   ANGLE      — 45-degree hero for depth, flat lay for kits, straight-on
//                for labels. Pick one per series and keep it.
//   LENS       — 85mm at f/8 keeps edges straight and the whole product
//                tack-sharp front to back; no wide-angle distortion.
//   LIGHT      — one large softbox camera-left plus a white bounce card
//                camera-right gives soft, repeatable light with no harsh
//                shadow and no blown highlights on glossy surfaces.
//   BACKGROUND — seamless matte paper in one fixed color; matte kills
//                reflections, seamless removes the horizon line.
//   STYLE      — clean e-commerce: true color, one soft floor shadow,
//                centered framing, generous margins, no props, no text.
//
// The filled example below mirrors the template word for word, so a
// generator (or a photographer) can copy it and change only the product
// name — everything else stays byte-for-byte identical across the series.

import { mkdirSync, writeFileSync } from "node:fs";

const TEMPLATE =
  "Studio product photo of [PRODUCT], " +
  "[ANGLE: 45-degree hero / flat lay / straight-on], " +
  "[LENS: 85mm, f/8, tack-sharp front to back], " +
  "[LIGHT: large softbox left, white bounce card right, no harsh shadow], " +
  "[BACKGROUND: seamless matte COLOR], " +
  "[STYLE: clean e-commerce, true color, soft floor shadow], " +
  "centered, generous margins, no props, no text.";

const EXAMPLE =
  "Studio product photo of a matte ceramic mug, 45-degree hero, " +
  "85mm, f/8, tack-sharp front to back, large softbox left, " +
  "white bounce card right, no harsh shadow, seamless matte warm-beige " +
  "background, clean e-commerce, true color, soft floor shadow, " +
  "centered, generous margins, no props, no text.";

const entry = [
  "Template: " + TEMPLATE,
  "",
  "Example: " + EXAMPLE,
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
