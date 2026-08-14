import Icono from './Iconos.jsx'
import { testimonios } from '../data/site.js'

export default function Testimonios() {
  return (
    <section id="testimonios" className="seccion">
      <div className="contenedor">
        <header className="seccion__encabezado">
          <span className="etiqueta">Testimonios</span>
          <h2>Casos de éxito</h2>
          <p className="seccion__intro">
            Resultados reales de clientes que pasaron del desorden contable a decisiones
            respaldadas en cifras.
          </p>
        </header>

        <div className="testimonios__grid">
          {testimonios.map((t) => (
            <figure key={t.nombre} className="testimonio">
              <div className="testimonio__estrellas" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Icono key={i} nombre="estrella" size={18} />
                ))}
              </div>
              <blockquote>{t.texto}</blockquote>
              <figcaption>
                <strong>{t.nombre}</strong>
                <span>{t.cargo}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
