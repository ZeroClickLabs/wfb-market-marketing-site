import { ICONS } from "@/components/wfb/art.generated";

// Dropdown values for fields that must match something in code: the brand icons and illustrations,
// colour tones, and the market ids.

export const ICON_NAMES = Object.keys(ICONS).filter((k) => !k.startsWith("illo-") && k !== "panorama" && k !== "sprig");
export const ILLUSTRATIONS = ["tomato", "sweet-corn", "carrots", "apple", "bread", "sunflower"];
export const TONES = ["heirloom", "bay", "corn", "kale", "beet", "deep", "sage", "kraft", "canvas", "paper", "kale-tint", "bay-tint", "heirloom-tint", "corn-tint", "beet-tint"];
export const MARKET_IDS = ["summer", "night", "popup", "winter"];
export const CATEGORY_KEYS = ["produce", "meat", "dairy", "bakery", "prepared", "flowers", "crafts", "other"];
export const NOTICE_TONES = ["info", "warning", "danger"];

const BY_NAME: Record<string, string[]> = {
  icon: ICON_NAMES,
  illustration: ILLUSTRATIONS,
  tone: TONES,
};

export function optionsFor(fieldName: string): string[] | undefined {
  return BY_NAME[fieldName];
}
