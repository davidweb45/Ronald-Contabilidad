import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import Icono from './Iconos.jsx'
import { empresa, mensajeWhatsapp } from '../data/site.js'

const enlaces = [
  { href: '/#inicio', texto: 'Inicio' },
  { href: '/#sobre-mi', texto: 'Sobre mí' },
  { href: '#servicios', texto: 'Servicios' },
  { href: '#testimonios', texto: 'Testimonios' },
  { href: '#contacto', texto: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = abierto ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [abierto])

  return (
    <header className={`nav ${scrolled ? 'nav--fijo' : ''}`}>
      <div className="contenedor nav__inner">
        <a href="/#inicio" className="nav__marca" onClick={() => setAbierto(false)}>
          <Logo size={42} />
          <span className="nav__marca-texto">
            <strong>{empresa.nombre}</strong>
            <small>{empresa.claim}</small>
          </span>
        </a>

        <nav className={`nav__menu ${abierto ? 'nav__menu--abierto' : ''}`}>
          {enlaces.map((e) => (
            <a key={e.href} href={e.href} onClick={() => setAbierto(false)}>
              {e.texto}
            </a>
          ))}
          <a
            className="btn btn--primario nav__cta"
            href={`https://wa.me/${empresa.whatsapp}?text=${mensajeWhatsapp}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => setAbierto(false)}
          >
            Agenda tu cita
          </a>
        </nav>

        <button
          className="nav__hamburguesa"
          onClick={() => setAbierto((v) => !v)}
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
        >
          <Icono nombre={abierto ? 'cerrar' : 'menu'} size={26} />
        </button>
      </div>
    </header>
  )
}
