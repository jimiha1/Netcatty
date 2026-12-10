import assert from "node:assert/strict";
import test from "node:test";

import {
  adjustLightnessToken,
  adjustSaturationToken,
  hexToHslToken,
  neutralChromeAccentHex,
  neutralChromeAccentToken,
  neutralChromeForegroundHex,
  neutralChromeForegroundToken,
  resolveReadableForegroundForHsl,
} from "./colorContrast.ts";

test("neutralChromeForegroundToken neutralizes saturated dark-theme foregrounds", () => {
  // #21B568 all-green terminal foreground (HSL ~ 152 69% 42%).
  assert.equal(neutralChromeForegroundToken("152 69.4% 41.6%", true), "0 0% 85%");
});

test("neutralChromeForegroundToken passes low-saturation foregrounds through unchanged", () => {
  assert.equal(neutralChromeForegroundToken("210 4% 90%", true), "210 4% 90%");
  assert.equal(neutralChromeForegroundToken("0 0% 100%", true), "0 0% 100%");
});

test("neutralChromeForegroundToken clamps light-theme foregrounds dark", () => {
  assert.equal(neutralChromeForegroundToken("152 69.4% 41.6%", false), "0 0% 22%");
});

test("neutralChromeForegroundToken returns invalid tokens unchanged", () => {
  assert.equal(neutralChromeForegroundToken("not-a-token", true), "not-a-token");
});

test("neutralChromeAccentToken neutralizes saturated dark-theme accents", () => {
  // #21B568 green terminal cursor used as the chrome accent.
  assert.equal(neutralChromeAccentToken("152 69.4% 41.6%", true), "0 0% 78%");
});

test("neutralChromeAccentToken passes low-saturation accents through unchanged", () => {
  assert.equal(neutralChromeAccentToken("210 4% 84%", true), "210 4% 84%");
});

test("neutralChromeAccentToken clamps light-theme accents dark", () => {
  assert.equal(neutralChromeAccentToken("152 69.4% 41.6%", false), "0 0% 35%");
});

test("neutralChromeAccentToken returns invalid tokens unchanged", () => {
  assert.equal(neutralChromeAccentToken("not-a-token", true), "not-a-token");
});

test("neutralChromeForegroundHex neutralizes saturated hex foregrounds", () => {
  assert.equal(neutralChromeForegroundHex("#21b568", true), "#d9d9d9");
  assert.equal(neutralChromeForegroundHex("#21b568", false), "#383838");
});

test("neutralChromeAccentHex neutralizes saturated hex accents", () => {
  assert.equal(neutralChromeAccentHex("#21b568", true), "#c7c7c7");
});

test("hex helpers pass low-saturation and invalid inputs through unchanged", () => {
  assert.equal(neutralChromeForegroundHex("#e5e7eb", true), "#e5e7eb");
  assert.equal(neutralChromeAccentHex("#ffffff", true), "#ffffff");
  assert.equal(neutralChromeForegroundHex("not-hex", true), "not-hex");
});

test("hexToHslToken converts hex colors with or without leading hash", () => {
  assert.equal(hexToHslToken("#000000"), "0 0% 0%");
  assert.equal(hexToHslToken("#ffffff"), "0 0% 100%");
  assert.equal(hexToHslToken("#ff0000"), "0 100% 50%");
  assert.equal(hexToHslToken("00ff00"), "120 100% 50%");
  assert.equal(hexToHslToken("#0000ff"), "240 100% 50%");
  assert.equal(hexToHslToken("#1e1e2e"), hexToHslToken("1e1e2e"));
});

test("adjustLightnessToken shifts lightness and clamps to [0, 100]", () => {
  assert.equal(adjustLightnessToken("240 21.1% 14.9%", 6), "240 21.1% 20.9%");
  assert.equal(adjustLightnessToken("240 21.1% 14.9%", -20), "240 21.1% 0%");
  assert.equal(adjustLightnessToken("240 21.1% 95%", 15), "240 21.1% 100%");
});

test("adjustSaturationToken scales saturation and clamps to [0, 100]", () => {
  assert.equal(adjustSaturationToken("220 50% 80%", 0.5), "220 25% 80%");
  assert.equal(adjustSaturationToken("220 80% 80%", 2), "220 100% 80%");
  assert.equal(adjustSaturationToken("220 80% 80%", -1), "220 0% 80%");
});

test("hexToHslToken pairs with resolveReadableForegroundForHsl", () => {
  assert.equal(resolveReadableForegroundForHsl(hexToHslToken("#111111")), "0 0% 100%");
  assert.equal(resolveReadableForegroundForHsl(hexToHslToken("#f5f5f5")), "0 0% 0%");
});
