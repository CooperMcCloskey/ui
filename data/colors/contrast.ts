import type { Attachment } from "svelte/attachments";
import { getActiveAccentColors, getActiveNeutralColors, theme } from "../../theme/data";
import { toRGB } from "./conversion";
import type { HexColor } from "./types";

export function getTextColorOn(background: HexColor): "var(--gray0)" | "var(--gray4)" {
  const white = getActiveNeutralColors().white;
  const black = getActiveNeutralColors().black;
  const lightText = contrastRatio(background, white) + 1 > contrastRatio(background, black);
  return lightText ? "var(--gray0)" : "var(--gray4)";
}

export function applyBackgroundColor(background: HexColor): string{
  if(!background) return "";
  const textColor = getTextColorOn(background)
  return `
    --background-color: ${background};
    background-color: ${background}; 
    color: ${textColor}; 
  `;
}

export function relativeLuminance(color: HexColor): number {
  const {r,g,b} = toRGB(color);
  const linearize = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

export function contrastRatio(a: HexColor, b: HexColor): number {
  const lumA = relativeLuminance(a);
  const lumB = relativeLuminance(b);
  const high = Math.max(lumA, lumB);
  const low = Math.min(lumA, lumB);
  return (high + 0.05) / (low + 0.05);
}

function getBackgroundColor(e: HTMLElement): HexColor{ return getComputedStyle(e).getPropertyValue("--background-color") as HexColor }

export function applyErrorText(invalid: boolean): Attachment<HTMLElement> {
  return (e) => {
    if(!invalid) return;

    const neutrals = getActiveNeutralColors();
    const accents = getActiveAccentColors();

    const backgroundCR = contrastRatio(getBackgroundColor(e), accents.red);
    const blackCR = contrastRatio(neutrals.black, accents.red)
    const whiteCR = contrastRatio(neutrals.white, accents.red);

    const previous = e.style.getPropertyValue("background-color");
    const previousPriority = e.style.getPropertyPriority("background-color");
    console.log("----")
    console.log(`backgroundCR: ${backgroundCR}`)
    console.log(`blackCR: ${blackCR}`)
    console.log(`whiteCR: ${whiteCR}`)

    if(backgroundCR >= 3.5 || (backgroundCR + 1 >= blackCR && backgroundCR >= whiteCR)) return;
    e.style.setProperty("background-color", `var(--${blackCR >= whiteCR ? "gray4" : "gray0"})`, "important")
    e.style.color = `var(--red) !important`;

    return () => e.style.setProperty("background-color", previous, previousPriority);
  }
}