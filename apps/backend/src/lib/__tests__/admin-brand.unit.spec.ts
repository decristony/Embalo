import { adminBrand, brandCss, readBrand } from "../../../admin-brand"

describe("marca no painel", () => {
  it("cliente sem admin.json mantém o painel padrão", () => {
    expect(readBrand("geada")).toBeNull()
    expect(adminBrand("geada")).toEqual([])
    expect(readBrand(undefined)).toBeNull()
  })
  it("não sai da pasta de clientes", () => expect(readBrand("../clients/embalo")).toBeNull())
  it("gera o CSS com as cores do cliente", () => {
    const css = brandCss(readBrand("embalo")!)
    expect(css).toContain("--button-inverted:#4f7d12")
    expect(css).not.toContain("undefined")
  })
  it("embute os arquivos do CSS próprio do cliente", () => {
    const css = brandCss(readBrand("embalo")!)
    expect(css).toContain("Big Shoulders")
    expect(css).not.toMatch(/url\(\.\//)
  })
})
