/** Logotipo e sinal da Embalo, desenhados em polígonos (gerados por marca.py). O rastro começa fino e termina grosso. */
export function LogoEmbalo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-4 -4 426 136" className={className} aria-hidden="true" focusable="false">
      <path fill="currentColor" fillRule="evenodd" d="M24.9,0.0 L76.9,0.0 L72.4,18.0 L38.4,18.0 L32.7,41.0 L60.7,41.0 L56.2,59.0 L28.2,59.0 L22.5,82.0 L56.5,82.0 L52.0,100.0 L0.0,100.0ZM85.9,0.0 L105.9,0.0 L112.0,36.0 L135.9,0.0 L155.9,0.0 L131.0,100.0 L113.0,100.0 L128.0,40.0 L112.0,64.0 L98.0,64.0 L94.0,40.0 L79.0,100.0 L61.0,100.0ZM164.9,0.0 L206.9,0.0 L217.4,14.0 L211.5,38.0 L198.7,49.0 L207.7,61.0 L201.5,86.0 L184.0,100.0 L140.0,100.0ZM207.0,100.0 L226.9,20.0 L249.9,0.0 L273.9,0.0 L286.9,20.0 L267.0,100.0 L249.0,100.0 L256.0,72.0 L232.0,72.0 L225.0,100.0ZM300.9,0.0 L318.9,0.0 L298.5,82.0 L328.5,82.0 L324.0,100.0 L276.0,100.0ZM353.4,18.0 L375.9,0.0 L399.9,0.0 L413.4,18.0 L397.5,82.0 L375.0,100.0 L351.0,100.0 L337.5,82.0ZM178.4,18.0 L198.4,18.0 L193.0,40.0 L173.0,40.0ZM168.5,58.0 L190.5,58.0 L184.5,82.0 L162.5,82.0ZM243.5,26.0 L252.4,18.0 L262.4,18.0 L267.5,26.0 L260.5,54.0 L236.5,54.0ZM369.7,25.0 L378.4,18.0 L388.4,18.0 L393.7,25.0 L381.2,75.0 L372.5,82.0 L362.5,82.0 L357.2,75.0Z" />
      <path fill="var(--sf-primary, #8fd62e)" d="M0.0,126.5 L304.9,112.0 L300.9,128.0 L0.0,128.0Z" />
    </svg>
  )
}

export function Rastro({ className = "" }: { className?: string; facetas?: boolean }) {
  return (
    <svg viewBox="0 0 110 38" className={className} aria-hidden="true" focusable="false">
      <path fill="var(--sf-primary, #8fd62e)" d="M0.0,32.5 L103.5,4.0 L96.0,34.0 L0.0,34.0Z" />
    </svg>
  )
}
