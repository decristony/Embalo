/** Ícone do app: a gota da marca sobre o fundo claro. Desenhado aqui porque o gerador de PNG não lê variáveis CSS. */
export function DropIcon({ side, color, background }: { side: number; color: string; background: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background }}>
      <svg width={side * 0.48} height={side * 0.64} viewBox="0 0 48 64">
        <path d="M24 1C24 1 46 25 46 41A22 22 0 0 1 2 41C2 25 24 1 24 1Z" fill={color} />
        <path d="M24 1 14 31 24 24 34 31Z" fill="#ffffff" opacity={0.34} />
        <path d="M17 46 11 59A22 22 0 0 0 37 59L31 46Z" fill="#7d1433" opacity={0.36} />
        <path d="M24 24 34 31 31 46H17L14 31Z" fill="#ffffff" opacity={0.5} />
      </svg>
    </div>
  )
}

/** Ícone da Embalo: o E inclinado sobre o rastro. */
export function RastroIcon({ side, color, background }: { side: number; color: string; background: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background }}>
      <svg width={side * 0.86} height={side * 0.86} viewBox="-10 -15 140 140">
        <path d="M46.5,-6.0 L98.5,-6.0 L94.0,12.0 L60.0,12.0 L54.2,35.0 L82.2,35.0 L77.8,53.0 L49.8,53.0 L44.0,76.0 L78.0,76.0 L73.5,94.0 L21.5,94.0Z" fill="#f3f5ef" />
        <path d="M8.0,116.5 L100.0,102.0 L96.0,118.0 L8.0,118.0Z" fill={color} />
      </svg>
    </div>
  )
}
