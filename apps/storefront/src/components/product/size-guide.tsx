/** Guia de medidas em folha que abre sob a escolha do tamanho. Valores de exemplo: cada loja confere com o fabricante. */
const GUIDES = {
  shoe: { head: ["Numeração", "Comprimento do pé"], rows: [["34", "22,5 cm"], ["35", "23 cm"], ["36", "24 cm"], ["37", "24,5 cm"], ["38", "25 cm"], ["39", "26 cm"], ["40", "26,5 cm"], ["41", "27 cm"], ["42", "28 cm"], ["43", "28,5 cm"], ["44", "29 cm"]] },
  top: { head: ["Tamanho", "Largura do peito", "Comprimento"], rows: [["P", "50 cm", "70 cm"], ["M", "53 cm", "72 cm"], ["G", "56 cm", "74 cm"], ["GG", "59 cm", "76 cm"]] },
}

export function SizeGuide({ option, values }: { option: string; values: string[] }) {
  const guide = option === "Numeração" ? GUIDES.shoe : option === "Tamanho" && values.includes("M") ? GUIDES.top : null
  if (!guide) return null
  return (
    <details className="bt-sizes">
      <summary>Guia de medidas</summary>
      <p>{guide === GUIDES.shoe ? "Meça o pé do calcanhar até o dedo mais longo." : "Compare com uma camiseta sua, esticada sobre a mesa."} Medidas de exemplo.</p>
      <table>
        <thead><tr>{guide.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{guide.rows.filter((r) => values.includes(r[0])).map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
    </details>
  )
}
