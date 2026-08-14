import Icono from './Iconos.jsx'
import { empresa, certificaciones, enfoque, mensajeWhatsapp } from '../data/site.js'

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="seccion">
      <div className="contenedor">
        <div className="sobre__grid">
          {/* Tarjeta lateral: foto + datos + certificaciones + CTA */}
          <aside className="sobre__ficha">
            <div className="sobre__foto">
              <img src="/andres.jpeg" alt={`${empresa.titular}, Contador Público`} />
            </div>
            <h3 className="sobre__nombre">{empresa.titular}</h3>
            <p className="sobre__cargo">Contador Público</p>

            <a
              className="btn btn--primario btn--bloque"
              href={`https://wa.me/${empresa.whatsapp}?text=${mensajeWhatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              Contactar
            </a>
          </aside>

          {/* Pasos numerados: cómo trabajo */}
          <div className="sobre__pasos">
            <header className="seccion__encabezado sobre__encabezado">
              <span className="etiqueta">Sobre mí</span>
              <h2>Contador profesional</h2>
              <p className="seccion__intro">
                Más de una década ayudando a empresas y personas a entender sus
                finanzas, cumplir con la norma y tomar decisiones con información
                confiable.
              </p>
            </header>

            <h3 className="sobre__pasos-titulo">Así trabajo contigo</h3>
            <ol className="pasos">
              {enfoque.map((paso, i) => (
                <li key={paso.titulo} className="paso">
                  <span className="paso__num">{i + 1}</span>
                  <div className="paso__texto">
                    <strong>{paso.titulo}</strong>
                    <p>{paso.detalle}</p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className="lista-check sobre__certs">
              {certificaciones.map((c) => (
                <li key={c}>
                  <Icono nombre="check" size={17} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
