import type { HexColor } from "../data/colors/types";

export type ColorSchemeType = "light" | "dark"
export type SelectedColorSchemeType = ColorSchemeType | "system";

type RequiredNeutralColors = "white" | "black" | "background";
type RequiredAccentColors = "red";

export type NeutralColorMap = Record<RequiredNeutralColors, HexColor> & Record<string, HexColor>
export type AccentColorMap = Record<RequiredAccentColors, HexColor> & Record<string, HexColor>

export type Theme = {
  colors: (
  | { type: "split", selectedSchemeType: SelectedColorSchemeType, light: NeutralColorMap, dark: NeutralColorMap } 
  | { type: "single", neutrals: NeutralColorMap }
  ) & { accents: AccentColorMap }
}