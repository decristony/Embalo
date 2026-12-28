import type { Line } from "@/components/cart/line-item"
import type { Cart } from "./medusa/cart"

/** Valor que é só número ("38") ganha o nome, para não ficar solto na linha. */
export const variantLabel = (v?: string | null) => (v && /^\d+$/.test(v) ? `Tamanho ${v}` : v ?? "")

/** Itens do carrinho na ordem em que entraram, prontos para a tela. */
export function cartLines(cart: Cart | null): Line[] {
  return [...(cart?.items ?? [])]
    .sort((a, b) => String(a.created_at).localeCompare(String(b.created_at)))
    .map((i) => ({
      id: i.id,
      variantId: i.variant_id,
      title: i.product_title ?? i.title,
      variant: variantLabel(i.variant_title),
      handle: i.product_handle ?? i.product?.handle,
      thumbnail: i.thumbnail,
      quantity: i.quantity,
      unit: Number(i.unit_price),
      total: Number(i.total ?? i.subtotal),
      currency: cart!.currency_code,
    }))
}
