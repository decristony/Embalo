/** Textos das lojas com casca "boutique" que mudam conforme o ramo. */
export const WORDS = {
  one: "peça",
  many: "peças",
  all: "Todas as peças",
  none: "Nenhuma peça encontrada",
  see: "Ver peças",
  inBag: "Peças na sacola",
  emptyBag: "Escolha uma peça e ela aparece aqui.",
  favoriteHint: "Toque no coração de uma peça para guardar aqui.",
  tab: "Peças",
  find: "Encontre a sua peça",
  search: "Buscar anel, colar, brinco",
  types: "Comprar por tipo de peça",
}
/** barSearch: texto do campo de busca no topo. Sem ele, o topo mostra só o ícone. */
export type Words = typeof WORDS & { barSearch?: string }
