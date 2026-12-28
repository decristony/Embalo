import { Barlow, Big_Shoulders, Albert_Sans, Archivo, Bricolage_Grotesque, Cabin, Figtree, Fraunces, Manrope } from "next/font/google"

// Baixadas no build e servidas pela loja (sem requisição ao Google no navegador do cliente — LGPD).
// Sem preload: ele vale para o arquivo todo, e cada loja baixaria as fontes de todos os temas. Assim o navegador
// só baixa a do tema em uso, com a fonte reserva de mesmas medidas até ela chegar.
export const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap", preload: false })
export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap", preload: false })
export const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap", preload: false })
export const albert = Albert_Sans({ subsets: ["latin"], variable: "--font-albert", display: "swap", preload: false })
export const cabin = Cabin({ subsets: ["latin"], variable: "--font-cabin", display: "swap", preload: false })
export const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", preload: false })
export const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", preload: false })
export const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-barlow", display: "swap", preload: false })
/** Sem itálico próprio: o navegador inclina a letra em 14 graus, o mesmo corte do logotipo da Embalo. */
export const bigShoulders = Big_Shoulders({ subsets: ["latin"], weight: ["800"], variable: "--font-big-shoulders", adjustFontFallback: false, display: "swap", preload: false })
