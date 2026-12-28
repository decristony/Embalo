/** Valor que é só número ("38") ganha o nome, para não ficar solto na linha. */
export const variantLabel = (v?: string | null) => (v && /^\d+$/.test(v) ? `Tamanho ${v}` : v ?? "")
