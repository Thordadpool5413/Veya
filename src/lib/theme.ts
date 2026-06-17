import type { ThemeId } from "@/lib/types";

export const themes: Array<{
  id: ThemeId;
  label: string;
  subtitle: string;
}> = [
  { id: "cloud", label: "Cloud", subtitle: "Airy, clean, reassuring" },
  { id: "glow", label: "Glow", subtitle: "Soft warmth with focus" },
  { id: "night", label: "Night", subtitle: "Quiet, private, low light" },
  { id: "bloom", label: "Bloom", subtitle: "Gentle, calm, lifted" },
  { id: "studio", label: "Studio", subtitle: "Minimal, polished, precise" },
  { id: "ocean", label: "Ocean", subtitle: "Cool, steady, clear" },
];

export const themeClassName = (theme: ThemeId) => `theme-${theme}`;

export function getThemeLabel(theme: ThemeId) {
  return themes.find((option) => option.id === theme)?.label ?? theme;
}

export const defaultTheme: ThemeId = "cloud";
