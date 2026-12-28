import type { Metadata } from "next"
import { cookies } from "next/headers"
import Link from "next/link"
import { PageHead } from "@/components/boutique/page-head"
import { ProductGrid } from "@/components/product/product-card"
import { getAppearance } from "@/lib/appearance"
import { FAVORITES_COOKIE, parseFavorites } from "@/lib/favorites"
import { listProducts } from "@/lib/medusa/catalog"
import { getTheme } from "@/themes"
import { WORDS } from "@/themes/words"

export const metadata: Metadata = { title: "Favoritos", robots: { index: false } }

export default async function FavoritesPage() {
  const handles = parseFavorites((await cookies()).get(FAVORITES_COOKIE)?.value)
  const [found, appearance] = await Promise.all([handles.length ? listProducts({ handle: handles, limit: handles.length }) : null, getAppearance()])
  // Na ordem em que foram favoritados; os que saíram da loja somem da lista
  const products = [...(found?.products ?? [])].sort((a, b) => handles.indexOf(a.handle ?? "") - handles.indexOf(b.handle ?? ""))
  const theme = getTheme(appearance.theme)
  const { Mark } = theme
  return (
    <div className="sf-container py-8 md:py-12">
      <PageHead><h1 className="sf-display mb-8 text-4xl">Favoritos</h1></PageHead>
      {products.length ? <ProductGrid products={products} theme={theme} priorityFirst={4} /> : (
        <div className="bt-void py-12 text-center">
          {Mark && <Mark className="bt-mark" facetas />}
          <p className="mb-8 text-lg">{theme.boutique ? (theme.words ?? WORDS).favoriteHint : "Toque no coração de um produto para guardar aqui."}</p>
          <Link href="/busca" className="sf-btn">{theme.boutique ? (theme.words ?? WORDS).see : "Ver produtos"}</Link>
        </div>
      )}
    </div>
  )
}
