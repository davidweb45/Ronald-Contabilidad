import { useEffect } from 'react'
import Icono from './Iconos.jsx'
import { legal } from '../data/legal.js'

export default function ModalLegal({ tipo, onCerrar }) {
  useEffect(() => {
    if (!tipo) return
    const onKey = (e) => e.key === 'Escape' && onCerrar()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [tipo, onCerrar])

  if (!tipo) return null
  const doc = legal[tipo]
  if (!doc) return null

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={doc.titulo} onClick={onCerrar}>
      <div className="modal__caja" onClick={(e) => e.stopPropagation()}>
        <header className="modal__cabecera">
          <h2>{doc.titulo}</h2>
          <button onClick={onCerrar} aria-label="Cerrar">
            <Icono nombre="cerrar" size={22} />
          </button>
        </header>
        <div className="modal__cuerpo">
          <p className="modal__fecha">Última actualización: enero de 2026</p>
          {doc.secciones.map((s) => (
            <section key={s.h}>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
