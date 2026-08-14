import { empresa } from './site.js'

// Textos base de referencia. Antes de publicar, valídalos con tu asesor jurídico
// y ajusta datos de identificación, jurisdicción y plazos.

export const legal = {
  aviso: {
    titulo: 'Aviso Legal',
    secciones: [
      {
        h: '1. Identificación del titular',
        p: `Este sitio web es operado por ${empresa.titular} — ${empresa.nombre}, Contador Público, NIT ${empresa.nit}, con domicilio en ${empresa.ciudad}. Correo de contacto: ${empresa.email}.`,
      },
      {
        h: '2. Objeto del sitio',
        p: 'Este portal tiene una finalidad informativa y de contacto. Presenta los servicios profesionales de asesoría y consultoría contable, planeación financiera, tributaria y patrimonial, así como actividades de capacitación.',
      },
      {
        h: '3. Alcance de la información',
        p: 'Los contenidos publicados son de carácter general y no constituyen asesoría contable, tributaria, financiera o legal aplicable a un caso concreto. Cualquier decisión debe tomarse previa consulta profesional individualizada. El titular no se responsabiliza por decisiones adoptadas únicamente con base en la información de este sitio.',
      },
      {
        h: '4. Propiedad intelectual',
        p: 'La marca, el logotipo, los textos, imágenes y demás elementos del sitio son propiedad del titular o se usan con autorización. Queda prohibida su reproducción total o parcial sin consentimiento previo y escrito.',
      },
      {
        h: '5. Enlaces a terceros',
        p: 'El sitio puede contener enlaces a plataformas externas (WhatsApp, redes sociales, herramientas de agendamiento). El titular no controla ni responde por los contenidos o políticas de dichos terceros.',
      },
      {
        h: '6. Ley aplicable',
        p: 'Estas condiciones se rigen por la legislación de la República de Colombia. Cualquier controversia se someterá a los jueces competentes del domicilio del titular.',
      },
    ],
  },

  terminos: {
    titulo: 'Términos y Condiciones',
    secciones: [
      {
        h: '1. Aceptación',
        p: 'El acceso y uso de este sitio implica la aceptación plena de estos Términos y Condiciones. Si no está de acuerdo con ellos, le solicitamos abstenerse de utilizar el portal.',
      },
      {
        h: '2. Uso permitido',
        p: 'El usuario se compromete a utilizar el sitio de forma lícita, absteniéndose de realizar conductas que afecten su funcionamiento, seguridad o disponibilidad, o que vulneren derechos de terceros.',
      },
      {
        h: '3. Solicitudes de contacto',
        p: 'El envío del formulario de contacto no genera por sí mismo una relación contractual ni vínculo profesional. La prestación de servicios se formaliza mediante propuesta aceptada y contrato u orden de servicio suscrito entre las partes.',
      },
      {
        h: '4. Honorarios y condiciones del servicio',
        p: 'Los valores, alcances, entregables y plazos de cada servicio se pactan de forma individual en la propuesta correspondiente. Los contenidos del sitio no constituyen oferta comercial vinculante.',
      },
      {
        h: '5. Confidencialidad y secreto profesional',
        p: 'La información entregada por el cliente en el marco de la relación profesional está amparada por el deber de reserva del Contador Público, conforme al Código de Ética de la profesión.',
      },
      {
        h: '6. Disponibilidad del sitio',
        p: 'El titular procura la disponibilidad continua del portal, pero no garantiza la ausencia de interrupciones por mantenimiento, fallas técnicas o causas ajenas a su control.',
      },
      {
        h: '7. Modificaciones',
        p: 'Estos términos pueden actualizarse en cualquier momento. La versión vigente será siempre la publicada en este sitio, con indicación de su fecha de actualización.',
      },
    ],
  },

  privacidad: {
    titulo: 'Política de Privacidad y Tratamiento de Datos',
    secciones: [
      {
        h: '1. Responsable del tratamiento',
        p: `${empresa.titular} — ${empresa.nombre}, NIT ${empresa.nit}, ${empresa.ciudad}. Canal de atención para el ejercicio de derechos: ${empresa.email}.`,
      },
      {
        h: '2. Datos que recolectamos',
        p: 'A través del formulario de contacto recolectamos nombre, correo electrónico, número telefónico, servicio de interés y la descripción del caso que el usuario decida compartir. No solicitamos datos sensibles a través del sitio.',
      },
      {
        h: '3. Finalidades',
        p: 'Los datos se utilizan para atender la solicitud recibida, elaborar y remitir propuestas de servicio, agendar reuniones, prestar los servicios contratados y, si el usuario lo autoriza, enviar información sobre capacitaciones y novedades normativas.',
      },
      {
        h: '4. Base legal y autorización',
        p: 'El tratamiento se realiza con fundamento en la autorización previa, expresa e informada del titular, conforme a la Ley 1581 de 2012, el Decreto 1074 de 2015 y demás normas concordantes.',
      },
      {
        h: '5. Derechos del titular',
        p: 'El titular puede conocer, actualizar y rectificar sus datos; solicitar prueba de la autorización; ser informado sobre el uso dado a sus datos; presentar quejas ante la Superintendencia de Industria y Comercio; y revocar la autorización o solicitar la supresión cuando proceda.',
      },
      {
        h: '6. Procedimiento para ejercer derechos',
        p: `Las consultas y reclamos se reciben en ${empresa.email}. Las consultas se atienden en un término máximo de diez (10) días hábiles y los reclamos en quince (15) días hábiles, prorrogables en los términos de ley.`,
      },
      {
        h: '7. Conservación y seguridad',
        p: 'Los datos se conservan por el tiempo necesario para cumplir las finalidades informadas y las obligaciones legales aplicables a la actividad contable. Se aplican medidas técnicas y administrativas razonables para proteger la información.',
      },
      {
        h: '8. Transferencias y encargados',
        p: 'Podemos apoyarnos en proveedores tecnológicos (correo electrónico, mensajería, agendamiento en línea) que actúan como encargados del tratamiento bajo condiciones de confidencialidad y seguridad.',
      },
      {
        h: '9. Cookies',
        p: 'Este sitio no utiliza cookies de publicidad ni de seguimiento de terceros. En caso de incorporarse herramientas de analítica, se informará previamente y se solicitará el consentimiento correspondiente.',
      },
    ],
  },
}
