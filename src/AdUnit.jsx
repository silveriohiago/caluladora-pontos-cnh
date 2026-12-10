import { useEffect, useRef } from 'react'
import { ADSENSE_CLIENT, ADSENSE_SLOT } from './adsense'

// Banner responsivo do AdSense. Sem slot configurado (ver adsense.js),
// não renderiza nada.
export default function AdUnit() {
  const ref = useRef(null)

  useEffect(() => {
    if (!ADSENSE_SLOT || !ref.current) return
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch {
      // AdSense ainda não carregou; ignora.
    }
  }, [])

  if (!ADSENSE_SLOT) return null

  return (
    <div style={{ margin: '16px 0' }}>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={ADSENSE_SLOT}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}
