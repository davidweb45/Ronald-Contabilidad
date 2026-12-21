import Logo from './Logo.jsx'
import Icono from './Iconos.jsx'
import { empresa, servicios } from '../data/site.js'

export default function Footer({ onAbrirLegal }) {
  const anio = new Date().getFullYear()

  return (
    <footer className="pie">
      <div className="contenedor pie__grid">
        <div className="pie__marca">
          <Logo size={54} variant="blanco" />
          <p className="pie__nombre">{empresa.nombre}</p>
          <p className="pie__claim">{empresa.claim}</p>
          <p className="pie__nit">NIT {empresa.nit}</p>
        </div>

        <nav className="pie__col">
          <h4>Navegación</h4>
          <a href="/#inicio">Inicio</a>
          <a href="/#sobre-mi">Sobre mí</a>
          <a href="#servicios">Servicios</a>
          <a href="#testimonios">Testimonios</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <nav className="pie__col">
          <h4>Servicios</h4>
          <a href="/contador-para-pymes/">Contabilidad para pymes</a>
          {servicios.map((s) => (
            <a key={s.id} href={`/#${s.id}`}>
              {s.titulo}
            </a>
          ))}
        </nav>

        <div className="pie__col">
          <h4>Contacto</h4>
          <a href={`mailto:${empresa.email}`}>
            <Icono nombre="correo" size={16} /> {empresa.email}
          </a>
          <a href={`tel:${empresa.telefono.replace(/\s/g, '')}`}>
            <Icono nombre="telefono" size={16} /> {empresa.telefono}
          </a>
          <span>
            <Icono nombre="ubicacion" size={16} /> {empresa.ciudad}
          </span>
          <div className="pie__redes">
            <a href={empresa.redes.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={empresa.redes.tiktok} target="_blank" rel="noreferrer">
              TikTok
            </a>
            <a href={empresa.redes.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>
      </div>

      {/* Aviso legal — sección solicitada al pie del sitio */}
      <div className="pie__legal">
        <div className="contenedor pie__legal-inner">
          <p className="pie__legal-texto">
            <strong>Aviso legal.</strong> La información publicada en este sitio es de
            carácter general e informativo y no constituye asesoría contable, tributaria
            o legal aplicable a un caso particular. Los servicios se prestan bajo
            propuesta y contrato individual. Datos personales tratados conforme a la Ley
            1581 de 2012.
          </p>
          <div className="pie__legal-enlaces">
            <button onClick={() => onAbrirLegal('aviso')}>Aviso Legal</button>
            <span aria-hidden="true">·</span>
            <button onClick={() => onAbrirLegal('terminos')}>Términos y Condiciones</button>
            <span aria-hidden="true">·</span>
            <button onClick={() => onAbrirLegal('privacidad')}>Política de Privacidad</button>
          </div>
        </div>
      </div>

      <div className="pie__copy">
        <div className="contenedor">
          © {anio} {empresa.nombre}. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
