import Icono from './Iconos.jsx'
import { servicios, empresa, mensajeWhatsapp } from '../data/site.js'

export default function Servicios() {
  return (
    <section id="servicios" className="seccion seccion--gris">
      <div className="contenedor">
        <header className="seccion__encabezado">
          <span className="etiqueta">Servicios</span>
          <h2>Seis formas de poner tus finanzas en orden</h2>
          <p className="seccion__intro">
            Desde una asesoría puntual hasta el acompañamiento integral de tu empresa o
            tu patrimonio familiar. Cada servicio se adapta al tamaño y al momento de tu
            negocio.
          </p>
        </header>

        <div className="servicios__grid">
          {servicios.map((s) => (
            <article key={s.id} id={s.id} className="servicio">
              <div className="servicio__icono">
                <Icono nombre={s.icono} size={26} />
              </div>
              <h3>{s.titulo}</h3>
              <p>{s.resumen}</p>
              <ul className="lista-check lista-check--sm">
                {s.puntos.map((p) => (
                  <li key={p}>
                    <Icono nombre="check" size={16} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              {s.id === 'consultoria' && (
                <a className="servicio__enlace" href="/contador-para-pymes/">
                  Contabilidad para pymes <Icono nombre="flecha" size={18} />
                </a>
              )}
              <a className="servicio__enlace" href="#contacto">
                Solicitar este servicio <Icono nombre="flecha" size={18} />
              </a>
            </article>
          ))}
        </div>

        <div className="cta-franja">
          <div>
            <h3>¿No sabes cuál servicio necesitas?</h3>
            <p>
              Cuéntame tu caso en una llamada corta y te digo con claridad por dónde
              empezar. Sin compromiso.
            </p>
          </div>
          <a
            className="btn btn--primario btn--lg"
            href={`https://wa.me/${empresa.whatsapp}?text=${mensajeWhatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            Hablemos por WhatsApp
            <Icono nombre="flecha" size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
