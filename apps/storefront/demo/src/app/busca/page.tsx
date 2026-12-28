import type { Metadata } from "next"
import Link from "next/link"
import { Catalog } from "@/components/demo/catalog"
import { Nothing, toEntries } from "@/lib/demo/entries"
import { listCategories, listProducts } from "@/lib/medusa/catalog"

export const metadata: Metadata = { title: "Todos os produtos" }

export default async function SearchPage() {
  const [{ products }, cats] = await Promise.all([listProducts({ limit: 200 }), listCategories()])
  return (
    <Catalog
      basePath="/busca" title="Todos os produtos" entries={toEntries(products)}
      intro={<nav aria-label="Comprar por categoria" className="bt-chips"><ul>{cats.filter((c) => !c.parent_category_id).map((c) => <li key={c.id}><Link href={`/categoria/${c.handle}`}>{c.name}</Link></li>)}</ul></nav>}
      empty={<Nothing><p className="mb-2 text-lg">Nenhum produto encontrado.</p><p className="text-muted">Confira a ortografia ou use uma palavra mais geral.</p></Nothing>}
    />
  )
}
