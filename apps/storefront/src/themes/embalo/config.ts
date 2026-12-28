import { barlow, bigShoulders } from "../fonts"
import type { ThemeDefinition } from "../types"
import { LogoEmbalo, Rastro } from "./logo"

/** Embalo: artigos esportivos. Casca de app escura, verde volt e o rastro como sinal da marca. */
export const embalo: ThemeDefinition = {
  key: "embalo",
  fontClass: `${barlow.variable} ${bigShoulders.variable}`,
  shell: "app",
  boutique: true,
  words: {
    one: "produto",
    many: "produtos",
    all: "Todos os produtos",
    none: "Nenhum produto encontrado",
    see: "Ver produtos",
    inBag: "Produtos na sacola",
    emptyBag: "O primeiro passo é escolher um tênis.",
    favoriteHint: "Toque no coração de um produto para guardar aqui.",
    tab: "Produtos",
    find: "Escolha o seu esporte",
    barSearch: "Buscar",
    search: "Buscar tênis, bola, camiseta",
    types: "Comprar por categoria",
  },
  Logo: LogoEmbalo,
  Mark: Rastro,
  appIcon: "rastro",
  sortButtons: true,
  categoryMates: true,
  sizeGuide: true,
  favorites: true,
  header: "left",
  hero: "stage",
  productImage: "square",
  grid: { base: 2, md: 3, lg: 4 },
  home: ["hero", "circles", "new", "intro", "offer"],
  newCount: 8,
}
