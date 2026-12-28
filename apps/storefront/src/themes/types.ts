import type { ComponentType } from "react"

/**
 * Tema = design da AGÊNCIA (layout, tipografia, CSS). A estrutura e os dados são os mesmos
 * para todos os temas; o dono da loja só muda cores principais, banners e textos pelo painel.
 */
export type HomeSection = "hero" | "intro" | "categories" | "new" | "middle" | "collections" | "explore" | "circles" | "offer" | "gift"

import type { Words } from "./words"

export type ThemeDefinition = {
  key: string
  /** Classes das fontes (next/font, servidas pela própria loja — sem chamada ao Google no navegador). */
  fontClass: string
  /** "app" = casca de aplicativo (barra inferior no celular, topo flutuante). Padrão: site. */
  shell?: "site" | "app"
  /**
   * Casca "app" com barra inferior de rótulos, sacola em gaveta, transição da foto entre
   * lista e produto, segunda foto e bolinhas de banho no cartão. Os textos dizem "sacola".
   */
  boutique?: boolean
  /** Textos do ramo na casca "boutique". Sem isso, os da joalheria. */
  words?: Words
  /** Ordenação em botões, no lugar da lista suspensa do navegador. */
  sortButtons?: boolean
  /** Na página do produto, sugere outros da mesma categoria quando não há coleção. */
  categoryMates?: boolean
  /** Mostra o guia de medidas na página do produto. */
  sizeGuide?: boolean
  /** Logotipo da marca. Sem ele, o nome da loja aparece em texto. */
  Logo?: ComponentType<{ className?: string }>
  /** Símbolo da marca: telas vazias, contador e confirmação da sacola. */
  Mark?: ComponentType<{ className?: string; facetas?: boolean }>
  /** "drop" = gota da marca na aba e na tela inicial, e loja instalável como app. Sem isso, a inicial do nome. */
  appIcon?: "drop" | "rastro"
  /** Coração nos produtos (página /favoritos). */
  favorites?: boolean
  header: "left" | "center"
  hero: "full-bleed" | "split" | "showcase" | "stage"
  /** Proporção das fotos de produto. */
  productImage: "square" | "portrait"
  /** Colunas da grade de produtos (celular / tablet / computador). */
  grid: { base: 1 | 2; md: 2 | 3; lg: 3 | 4 | 5 }
  /** Ordem das seções da página inicial. */
  home: HomeSection[]
  /** Quantos produtos na vitrine "novidades". */
  newCount: number
}
