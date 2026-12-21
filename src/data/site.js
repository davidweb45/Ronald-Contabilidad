// Datos editables del sitio. Cambia aquí los textos y datos de contacto.

export const esPyme = /^\/contador-para-pymes(?:\/index\.html|\/)?$/.test(window.location.pathname)
export const whatsappPrincipal = '573017710188'

export const empresa = {
  nombre: 'Ronald Contabilidad',
  iniciales: 'RC',
  claim: 'Contador Público · Asesoría y Consultoría',
  titular: 'Ronald Contreras',
  nit: '000.000.000-0',
  ciudad: 'Bogotá, Colombia',
  email: 'contacto@ronaldcontabilidad.com',
  telefono: esPyme ? '+' + whatsappPrincipal : '+57 300 000 0000',
  whatsapp: esPyme ? whatsappPrincipal : '573000000000', // solo dígitos, con indicativo del país
  horario: 'Lunes a viernes, 8:00 a.m. – 6:00 p.m.',
  agendaUrl: 'https://calendly.com/', // reemplaza por tu enlace de agendamiento
  redes: {
    instagram: 'https://instagram.com/',
    tiktok: 'https://tiktok.com/',
    facebook: 'https://facebook.com/',
    linkedin: 'https://linkedin.com/',
  },
}

export const mensajeWhatsapp = encodeURIComponent(
  esPyme ? 'Hola, quisiera cotizar el acompañamiento contable para mi pyme.' : 'Hola, vengo de la página web y quisiera agendar una asesoría contable.'
)

export const servicios = [
  {
    id: 'asesorias',
    titulo: 'Asesorías',
    resumen:
      'Acompañamiento puntual para resolver dudas contables, tributarias y financieras de tu negocio.',
    puntos: [
      'Diagnóstico contable inicial',
      'Respuesta a requerimientos DIAN',
      'Acompañamiento en decisiones del día a día',
    ],
    icono: 'usuarios',
  },
  {
    id: 'consultoria',
    titulo: 'Consultoría',
    resumen:
      'Análisis a profundidad de tu operación para optimizar procesos, costos y estructura contable.',
    puntos: [
      'Diagnóstico integral de la empresa',
      'Reestructuración de procesos contables',
      'Informes gerenciales y KPIs',
    ],
    icono: 'grafico',
  },
  {
    id: 'planeacion-financiera',
    titulo: 'Planeación Financiera',
    resumen:
      'Construimos el plan que ordena tus finanzas: flujo de caja, presupuesto y metas de crecimiento.',
    puntos: [
      'Presupuesto y flujo de caja proyectado',
      'Análisis de rentabilidad por línea',
      'Estrategia de inversión y ahorro',
    ],
    icono: 'torta',
  },
  {
    id: 'planeacion-tributaria',
    titulo: 'Planeación Tributaria',
    resumen:
      'Estrategias legales para reducir la carga fiscal y cumplir a tiempo con todas tus obligaciones.',
    puntos: [
      'Proyección de impuestos del año',
      'Aprovechamiento de beneficios tributarios',
      'Calendario y cumplimiento oportuno',
    ],
    icono: 'documento',
  },
  {
    id: 'planeacion-patrimonial',
    titulo: 'Planeación Patrimonial',
    resumen:
      'Protegemos y organizamos tu patrimonio personal y familiar con visión de largo plazo.',
    puntos: [
      'Estructuración y protección de activos',
      'Sucesión y relevo generacional',
      'Optimización del patrimonio declarado',
    ],
    icono: 'escudo',
  },
  {
    id: 'capacitaciones-talleres',
    titulo: 'Capacitaciones y Talleres',
    resumen:
      'Formación práctica para equipos, emprendedores y empresas que quieren entender sus números.',
    puntos: [
      'Talleres a la medida para tu equipo',
      'Charlas de finanzas para emprendedores',
      'Actualización en normativa vigente',
    ],
    icono: 'birrete',
  },
]

export const trayectoria = [
  {
    anio: '2014',
    titulo: 'Contador Público',
    detalle: 'Graduado y matriculado ante la Junta Central de Contadores.',
  },
  {
    anio: '2017',
    titulo: 'Especialización en Gerencia Tributaria',
    detalle: 'Enfoque en planeación fiscal para pymes y personas naturales.',
  },
  {
    anio: '2020',
    titulo: 'Práctica independiente',
    detalle: 'Inicio de la firma de asesoría y consultoría contable.',
  },
  {
    anio: '2026',
    titulo: '+150 clientes acompañados',
    detalle: 'Empresas, independientes y familias en todo el país.',
  },
]

export const valores = [
  {
    titulo: 'Transparencia',
    detalle: 'Informes claros, sin letra menuda y con cifras que puedes explicar.',
  },
  {
    titulo: 'Cumplimiento',
    detalle: 'Cada obligación presentada a tiempo, con respaldo documental.',
  },
  {
    titulo: 'Cercanía',
    detalle: 'Un contador que responde, explica y acompaña las decisiones.',
  },
  {
    titulo: 'Confidencialidad',
    detalle: 'Tu información financiera tratada con reserva profesional.',
  },
]

export const certificaciones = [
  'Tarjeta profesional vigente — Junta Central de Contadores',
  'Especialista en Gerencia Tributaria',
  'Certificación en Normas Internacionales (NIIF para pymes)',
  'Actualización permanente en normativa DIAN',
]

// Pasos / enfoque de trabajo — lista numerada de la sección "Sobre mí"
export const enfoque = [
  {
    titulo: 'Entiendo tu situación',
    detalle:
      'Empezamos con un diagnóstico claro de tus finanzas, tus obligaciones y tus metas, sin tecnicismos innecesarios.',
  },
  {
    titulo: 'Ordeno tus números',
    detalle:
      'Pongo al día tu contabilidad, organizo la información y me aseguro de que cada cifra tenga respaldo.',
  },
  {
    titulo: 'Te ayudo a decidir',
    detalle:
      'Recibes informes claros y acompañamiento continuo para tomar mejores decisiones y pagar lo justo en impuestos.',
  },
]

export const testimonios = [
  {
    nombre: 'Marcela R.',
    cargo: 'Fundadora, tienda de decoración',
    texto:
      'Llegué con tres años de contabilidad atrasada y una sanción encima. En seis meses quedamos al día y hoy sé exactamente cuánto gana mi negocio.',
  },
  {
    nombre: 'Andrés G.',
    cargo: 'Gerente, empresa de logística',
    texto:
      'La planeación tributaria nos ahorró una cifra que no imaginábamos, todo dentro de la ley. Los informes mensuales cambiaron nuestra forma de decidir.',
  },
  {
    nombre: 'Familia Duarte',
    cargo: 'Planeación patrimonial',
    texto:
      'Nos ayudó a ordenar el patrimonio familiar y dejar todo claro para la siguiente generación. Explica de una forma que cualquiera entiende.',
  },
]

export const estadisticas = [
  { valor: '+150', etiqueta: 'clientes acompañados' },
  { valor: '+10', etiqueta: 'años de experiencia' },
  { valor: '6', etiqueta: 'líneas de servicio' },
  { valor: '100%', etiqueta: 'cumplimiento en plazos' },
]
