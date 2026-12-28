import Image from "next/image"
import type { ReactNode } from "react"
import type { Appearance } from "@/lib/appearance"

/** Abertura das telas internas. Sem estilo no tema, é só um bloco comum. A foto é decorativa. */
export function PageHead({ photo, children }: { photo?: string | null; children: ReactNode }) {
  return (
    <div className="bt-head" data-photo={photo ? "" : undefined}>
      {photo && <span className="bt-head-photo" aria-hidden="true"><Image src={photo} alt="" fill sizes="(min-width: 768px) 420px, 200px" className="object-cover" /></span>}
      {children}
    </div>
  )
}

/** Foto da categoria, a mesma do atalho da página inicial (vem do painel). */
export const categoryPhoto = (a: Appearance, handle: string) => (a.banners["home-categories"] ?? []).find((b) => b.link === `/categoria/${handle}`)?.image.url
