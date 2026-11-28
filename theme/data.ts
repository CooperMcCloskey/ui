import { MediaQuery } from "svelte/reactivity";
import { defaultTheme } from "../styling/defaultTheme";
import type { AccentColorMap, ColorSchemeType, NeutralColorMap } from "./types";

export let theme = defaultTheme

const systemSchemeTypeQuery = new MediaQuery("prefers-color-scheme: light");
const getSystemSchemeType: ()=>ColorSchemeType = ()=>systemSchemeTypeQuery.current ? "light" : "dark";
function getActiveColorSchemeType(): ColorSchemeType{
  if(theme.colors.type === "single") throw new Error("Checking active theme type on a single theme");
  const schemeType = theme.colors.selectedSchemeType;
  return schemeType === "system" ? getSystemSchemeType() : schemeType
}

export function getActiveNeutralColors(): NeutralColorMap{
  if(theme.colors.type === "single") return theme.colors.neutrals;
  return getActiveColorSchemeType() === "light" ? theme.colors.light : theme.colors.dark;
}
export function getActiveAccentColors(): AccentColorMap { return theme.colors.accents }