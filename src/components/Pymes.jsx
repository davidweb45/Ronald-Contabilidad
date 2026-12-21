import Hero from './Hero.jsx'
import Icono from './Iconos.jsx'

const procesos = [
  {
    icono: 'grafico',
    titulo: 'Ventas y costos',
    texto: 'Comparamos las ventas de cada línea de negocio con sus costos. Así puedes ver qué productos dejan margen y cuáles necesitan un ajuste de precio.',
  },
  {
    icono: 'torta',
    titulo: 'Flujo de caja',
    texto: 'Cruzamos las fechas de cobro de tus facturas con los pagos a proveedores. Si vendes a 60 días y pagas a 30, calculamos cuánto dinero necesitas para cubrir la diferencia.',
  },
  {
    icono: 'usuarios',
    titulo: 'Consultoría contable y tributaria',
    texto: 'Revisamos los soportes de tus operaciones y las obligaciones de tu empresa. Organizamos los próximos vencimientos para que puedas reservar el dinero de los impuestos.',
  },
]

export default function Pymes() {
  return (
    <>
      <Hero>
        <h1>Contador para <span className="resaltado">pymes</span> en Bogotá</h1>
        <p>
          ¿Tu empresa vende más, pero sigue corta de efectivo? Revisemos tus cuentas
          para saber cuánto ganas, qué te deben y qué pagos se acercan.
        </p>
      </Hero>
      <section id="servicios" className="seccion seccion--gris">
        <div className="contenedor">
          <header className="seccion__encabezado">
            <span className="etiqueta">Contabilidad para pymes</span>
            <h2>¿Qué procesos contables revisamos en tu empresa?</h2>
          </header>
          <div className="servicios__grid">
            {procesos.map(({ icono, titulo, texto }) => (
              <article className="servicio" key={titulo}>
                <div className="servicio__icono"><Icono nombre={icono} size={26} /></div>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="seccion">
        <div className="contenedor">
          <header className="seccion__encabezado">
            <span className="etiqueta">Trabajo mes a mes</span>
            <h2>¿Qué incluye el acompañamiento mensual?</h2>
            <p className="seccion__intro">
              Primero acordamos qué tareas asume tu equipo y cuáles quedan a mi cargo.
              Según el alcance, cada mes podemos revisar el cierre contable, comparar
              los resultados con el presupuesto y definir qué cobrar, pagar o ajustar
              antes del siguiente cierre.
            </p>
          </header>
          <div className="cta-franja">
            <div>
              <h3>¿Cuánto cuesta un contador para tu pyme?</h3>
              <p>
                Para preparar tu cotización, cuéntame a qué se dedica tu empresa,
                cuántas facturas maneja al mes y si buscas una consulta puntual
                o apoyo continuo.
              </p>
            </div>
            <a className="btn btn--primario btn--lg" href="#contacto">Solicitar cotización</a>
          </div>
        </div>
      </section>
    </>
  )
}
