import { aurora } from "./aurora/config"
import { embalo } from "./embalo/config"
import { geada } from "./geada/config"
import { terra } from "./terra/config"
import type { ThemeDefinition } from "./types"

/** Temas disponíveis. Novo tema de cliente: criar a pasta e registrar aqui. */
const THEMES: Record<string, ThemeDefinition> = { aurora, embalo, geada, terra }

export function getTheme(key: string): ThemeDefinition {
  return THEMES[key] ?? aurora
}
export type { ThemeDefinition }
