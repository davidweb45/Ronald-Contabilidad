import Icono from './Iconos.jsx'
import { empresa, mensajeWhatsapp, whatsappPrincipal } from '../data/site.js'

const ayudadoA = [
  'Empresas',
  'Independientes',
  'Emprendedores',
  'Comercios',
  'Familias',
]

export default function Hero({ children }) {
  return (
    <section id="inicio" className="hero">
      {/* Formas geométricas decorativas detrás de la foto */}
      <div className="hero__formas" aria-hidden="true">
        <span className="hero__forma hero__forma--1" />
        <span className="hero__forma hero__forma--2" />
        <span className="hero__forma hero__forma--3" />
      </div>

      <div className="contenedor hero__inner">
        <div className="hero__texto">
          {children ?? (<>
          <h1>
            Si quieres que el <span className="resaltado">2026</span> sea el año en
            que tus números por fin estén claros…
          </h1>
          <p>
            Estás en el lugar donde un Contador Público te ayuda a ordenar tus finanzas,
            pagar lo justo en impuestos y decidir con un sistema{' '}
            <strong>claro</strong> que convierte tus cuentas en tranquilidad.
          </p>
          </>)}

          <a
            className="btn btn--crema btn--lg"
            href={`https://wa.me/${whatsappPrincipal}?text=${mensajeWhatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            Contacta con mi equipo
            <Icono nombre="flecha" size={20} />
          </a>
        </div>

        <div className="hero__foto">
          <img src="/andres.png" alt={`${empresa.titular}, Contador Público`} />
        </div>
      </div>

      {/* Barra de confianza */}
      <div className="contenedor">
        <div className="hero__trust">
          <span className="hero__trust-label">Hemos ayudado a:</span>
          <ul className="hero__trust-lista">
            {ayudadoA.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
