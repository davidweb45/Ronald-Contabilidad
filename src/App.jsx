import { useCallback, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Pymes from './components/Pymes.jsx'
import Hero from './components/Hero.jsx'
import SobreMi from './components/SobreMi.jsx'
import Servicios from './components/Servicios.jsx'
import Testimonios from './components/Testimonios.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'
import ModalLegal from './components/ModalLegal.jsx'
import Icono from './components/Iconos.jsx'
import { empresa, mensajeWhatsapp, esPyme } from './data/site.js'

export default function App() {
  const [legalAbierto, setLegalAbierto] = useState(null)
  const abrirLegal = useCallback((tipo) => setLegalAbierto(tipo), [])
  const cerrarLegal = useCallback(() => setLegalAbierto(null), [])

  return (
    <>
      <Navbar />
      <main>
        {esPyme ? <Pymes /> : (
          <>
            <Hero />
            <SobreMi />
            <Servicios />
          </>
        )}
        <Testimonios />
        <Contacto onAbrirLegal={abrirLegal} />
      </main>
      <Footer onAbrirLegal={abrirLegal} />
      <ModalLegal tipo={legalAbierto} onCerrar={cerrarLegal} />

      <a
        className="wa-flotante"
        href={`https://wa.me/${empresa.whatsapp}?text=${mensajeWhatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp"
      >
        <Icono nombre="whatsapp" size={26} />
      </a>
    </>
  )
}
