import { colord, extend } from "colord";
import mixPlugin from "colord/plugins/mix";
import a11yPlugin from "colord/plugins/a11y";

extend([mixPlugin, a11yPlugin]);

export type HarmonyRule = 'golden' | 'analogous' | 'triadic' | 'split-complementary' | 'monochromatic';

export interface PaletteColors {
  main: string;
  color2: string;
  color3: string;
}

/**
 * Generates the 3-color palette from a given main hex color and harmony rule.
 */
export function generatePalette(mainHex: string, rule: HarmonyRule = 'golden'): PaletteColors {
  const mainColor = colord(mainHex);
  const mainHsl = mainColor.toHsl();
  
  let c2Hex = mainHex;
  let c3Hex = mainHex;

  switch (rule) {
    case 'golden':
      c2Hex = colord({ ...mainHsl, h: (mainHsl.h + 137.5) % 360 }).toHex();
      c3Hex = mainColor.desaturate(0.6).toHex();
      break;
    case 'analogous':
      c2Hex = colord({ ...mainHsl, h: (mainHsl.h + 30) % 360 }).toHex();
      c3Hex = colord({ ...mainHsl, h: (mainHsl.h - 30 + 360) % 360 }).toHex();
      break;
    case 'triadic':
      c2Hex = colord({ ...mainHsl, h: (mainHsl.h + 120) % 360 }).toHex();
      c3Hex = colord({ ...mainHsl, h: (mainHsl.h + 240) % 360 }).toHex();
      break;
    case 'split-complementary':
      c2Hex = colord({ ...mainHsl, h: (mainHsl.h + 150) % 360 }).toHex();
      c3Hex = colord({ ...mainHsl, h: (mainHsl.h + 210) % 360 }).toHex();
      break;
    case 'monochromatic':
      c2Hex = mainColor.isDark() ? mainColor.lighten(0.3).toHex() : mainColor.darken(0.3).toHex();
      c3Hex = mainColor.isDark() ? mainColor.lighten(0.6).toHex() : mainColor.darken(0.6).toHex();
      break;
  }

  return {
    main: mainColor.toHex(),
    color2: c2Hex,
    color3: c3Hex,
  };
}

/**
 * Validates if a string is a valid HEX color.
 */
export function isValidHex(hex: string): boolean {
  return colord(hex).isValid();
}

/**
 * Calculates WCAG contrast against white and black and returns formatted strings.
 */
export function getContrastInfo(hex: string) {
  const color = colord(hex);
  const contrastWhite = color.contrast("#ffffff");
  const contrastBlack = color.contrast("#000000");

  const getRating = (ratio: number) => {
    if (ratio >= 7) return "AAA";
    if (ratio >= 4.5) return "AA";
    if (ratio >= 3) return "AA Large";
    return "Fail";
  };

  return {
    white: { ratio: contrastWhite.toFixed(2), rating: getRating(contrastWhite) },
    black: { ratio: contrastBlack.toFixed(2), rating: getRating(contrastBlack) },
  };
}
