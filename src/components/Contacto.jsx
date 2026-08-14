import { useState } from 'react'
import Icono from './Iconos.jsx'
import { empresa, servicios, mensajeWhatsapp } from '../data/site.js'

const inicial = {
  nombre: '',
  email: '',
  telefono: '',
  servicio: '',
  mensaje: '',
  autoriza: false,
}

export default function Contacto({ onAbrirLegal }) {
  const [datos, setDatos] = useState(inicial)
  const [enviado, setEnviado] = useState(false)

  const cambiar = (e) => {
    const { name, value, type, checked } = e.target
    setDatos((d) => ({ ...d, [name]: type === 'checkbox' ? checked : value }))
  }

  // Sin backend: el formulario compone el mensaje y lo abre en WhatsApp.
  // Para enviarlo por correo, cambia `enviar` por un mailto o conéctalo a tu API.
  const enviar = (e) => {
    e.preventDefault()
    const texto = [
      `Hola, soy ${datos.nombre}.`,
      datos.servicio && `Me interesa: ${datos.servicio}.`,
      datos.mensaje && `Mensaje: ${datos.mensaje}`,
      `Correo: ${datos.email}`,
      datos.telefono && `Teléfono: ${datos.telefono}`,
    ]
      .filter(Boolean)
      .join('\n')

    window.open(
      `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`,
      '_blank',
      'noopener'
    )
    setEnviado(true)
    setDatos(inicial)
  }

  return (
    <section id="contacto" className="seccion seccion--azul">
      <div className="contenedor contacto__grid">
        <div className="contacto__info">
          <span className="etiqueta etiqueta--clara">Contacto</span>
          <h2>Agendemos tu primera consulta</h2>
          <p>
            Escríbeme por el canal que prefieras. Reviso cada mensaje personalmente y
            respondo en menos de 24 horas hábiles.
          </p>

          <ul className="contacto__datos">
            <li>
              <Icono nombre="correo" size={20} />
              <a href={`mailto:${empresa.email}`}>{empresa.email}</a>
            </li>
            <li>
              <Icono nombre="telefono" size={20} />
              <a href={`tel:${empresa.telefono.replace(/\s/g, '')}`}>
                {empresa.telefono}
              </a>
            </li>
            <li>
              <Icono nombre="reloj" size={20} />
              <span>{empresa.horario}</span>
            </li>
            <li>
              <Icono nombre="ubicacion" size={20} />
              <span>{empresa.ciudad}</span>
            </li>
          </ul>

          <div className="contacto__canales">
            <a
              className="canal"
              href={`https://wa.me/${empresa.whatsapp}?text=${mensajeWhatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              <Icono nombre="whatsapp" size={22} />
              <div>
                <strong>WhatsApp</strong>
                <span>Respuesta inmediata</span>
              </div>
            </a>
            <a className="canal" href={empresa.agendaUrl} target="_blank" rel="noreferrer">
              <Icono nombre="calendario" size={22} />
              <div>
                <strong>Agendamiento de citas</strong>
                <span>Elige día y hora disponible</span>
              </div>
            </a>
          </div>

          <div className="contacto__redes">
            <span>Sígueme:</span>
            <a href={empresa.redes.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={empresa.redes.tiktok} target="_blank" rel="noreferrer">
              TikTok
            </a>
            <a href={empresa.redes.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={empresa.redes.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <form className="formulario" onSubmit={enviar}>
          <h3>Formulario de contacto</h3>

          <label>
            Nombre completo
            <input
              name="nombre"
              value={datos.nombre}
              onChange={cambiar}
              required
              placeholder="Tu nombre"
            />
          </label>

          <div className="formulario__fila">
            <label>
              Correo electrónico
              <input
                type="email"
                name="email"
                value={datos.email}
                onChange={cambiar}
                required
                placeholder="tucorreo@dominio.com"
              />
            </label>
            <label>
              Teléfono
              <input
                name="telefono"
                value={datos.telefono}
                onChange={cambiar}
                placeholder="300 000 0000"
              />
            </label>
          </div>

          <label>
            Servicio de interés
            <select name="servicio" value={datos.servicio} onChange={cambiar} required>
              <option value="">Selecciona una opción</option>
              {servicios.map((s) => (
                <option key={s.id} value={s.titulo}>
                  {s.titulo}
                </option>
              ))}
              <option value="Otro">Otro / No estoy seguro</option>
            </select>
          </label>

          <label>
            Cuéntame tu caso
            <textarea
              name="mensaje"
              rows={4}
              value={datos.mensaje}
              onChange={cambiar}
              placeholder="Describe brevemente tu situación actual"
            />
          </label>

          <label className="formulario__check">
            <input
              type="checkbox"
              name="autoriza"
              checked={datos.autoriza}
              onChange={cambiar}
              required
            />
            <span>
              Autorizo el tratamiento de mis datos personales conforme a la{' '}
              <button type="button" className="enlace-inline" onClick={() => onAbrirLegal('privacidad')}>
                Política de Privacidad
              </button>
              .
            </span>
          </label>

          <button type="submit" className="btn btn--primario btn--lg btn--bloque">
            Enviar mensaje
            <Icono nombre="flecha" size={20} />
          </button>

          {enviado && (
            <p className="formulario__ok" role="status">
              Se abrió WhatsApp con tu mensaje listo para enviar. Si no se abrió,
              escríbeme a {empresa.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
