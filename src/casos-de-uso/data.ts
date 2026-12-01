// Cada caso sale de un proyecto real (fichas de RUBRA-OS/estado). Solo se nombra a los
// clientes que autorizaron aparecer con nombre (Pradere, Acacia, Desquiciado, Blue Sky)
// y a productos propios (ClubAr, CRM de RUBRA); el resto va por rubro. Desquiciado:
// el portal está construido pero sin clientes operando, no afirmar uso real.
export type Funcion = 'cobranza' | 'atencion' | 'ventas' | 'operaciones'
export type Industria = 'clubes' | 'vinos' | 'construccion' | 'comercio' | 'turismo' | 'servicios'

interface Texto {
  titulo: string
  dolor: string
  pasos: string[]
  prueba: string
}

export interface CasoDeUso {
  id: string
  funcion: Funcion
  /** Vacío = sirve para todas las industrias. */
  industrias: Industria[]
  es: Texto
  en: Texto
}

export const FUNCIONES: Record<Funcion, { es: string; en: string }> = {
  cobranza: { es: 'Cobranza', en: 'Collections' },
  atencion: { es: 'Atención', en: 'Customer service' },
  ventas: { es: 'Ventas', en: 'Sales' },
  operaciones: { es: 'Operaciones', en: 'Operations' },
}

export const INDUSTRIAS: Record<Industria, { es: string; en: string }> = {
  clubes: { es: 'Clubes y deporte', en: 'Clubs and sports' },
  vinos: { es: 'Vinos y bodegas', en: 'Wine' },
  construccion: { es: 'Construcción', en: 'Construction' },
  comercio: { es: 'Comercio y fabricantes', en: 'Retail and manufacturing' },
  turismo: { es: 'Turismo', en: 'Hospitality' },
  servicios: { es: 'Servicios profesionales', en: 'Professional services' },
}

export const casosDeUso: CasoDeUso[] = [
  {
    id: 'cobrar-cuotas-debito',
    funcion: 'cobranza',
    industrias: ['clubes'],
    es: {
      titulo: 'Cobrar las cuotas por débito automático y saber quién debe',
      dolor: 'El tesorero persigue a cada socio por WhatsApp y nunca sabe con certeza quién está al día.',
      pasos: [
        'Día 1: se generan las cuotas del mes para todos los socios.',
        'El socio adherido paga solo, por débito de Mercado Pago.',
        'El pago se imputa a su cuota y le llega el recibo.',
        'El que no pagó aparece en Morosos con el recargo calculado.',
      ],
      prueba: 'Deportivo Pradere (193 socios, en producción desde junio de 2026) y los clubes que usan ClubAr.',
    },
    en: {
      titulo: 'Collect membership fees by direct debit and know who owes what',
      dolor: 'The treasurer chases every member on WhatsApp and never knows for sure who is up to date.',
      pasos: [
        'Day 1: the month’s fees are generated for every member.',
        'Members on direct debit pay automatically through Mercado Pago.',
        'The payment is matched to their fee and they get a receipt.',
        'Anyone who didn’t pay shows up under Overdue, with the late fee calculated.',
      ],
      prueba: 'Deportivo Pradere (193 members, live since June 2026) and the clubs that run on ClubAr.',
    },
  },
  {
    id: 'perdonar-recargo',
    funcion: 'cobranza',
    industrias: ['clubes'],
    es: {
      titulo: 'No cobrarle recargo al que pagó a tiempo pero avisó tarde',
      dolor: 'El socio transfirió antes del vencimiento, lo cargan después y el sistema le cobra recargo igual.',
      pasos: [
        'El socio manda el comprobante.',
        'Se carga el cobro con la fecha real de pago.',
        'El sistema ve que fue antes del vencimiento y no aplica el recargo.',
      ],
      prueba: 'ClubAr, en producción desde noviembre de 2026.',
    },
    en: {
      titulo: 'Skip the late fee for members who paid on time but reported it late',
      dolor: 'The member paid by transfer before the due date, it gets logged later, and the system charges a late fee anyway.',
      pasos: [
        'The member sends the receipt.',
        'The payment is logged with the actual payment date.',
        'The system sees it was before the due date and skips the late fee.',
      ],
      prueba: 'ClubAr, live since November 2026.',
    },
  },
  {
    id: 'pagos-sin-imputar',
    funcion: 'cobranza',
    industrias: [],
    es: {
      titulo: 'Encontrar los pagos que entraron y nadie imputó',
      dolor: 'Mercado Pago cobró, pero la plata no aparece contra ninguna deuda y la caja no cierra.',
      pasos: [
        'Todas las noches un proceso compara los cobros de Mercado Pago con lo registrado.',
        'Lo que no coincide aparece en Caja, con un aviso en el inicio del panel.',
        'Se imputa con un clic.',
      ],
      prueba: 'ClubAr: los avisos de Mercado Pago no siempre llegan, así que el sistema los busca solo.',
    },
    en: {
      titulo: 'Find payments that came in and were never matched',
      dolor: 'Mercado Pago collected the money, but it isn’t matched to any balance and the books don’t close.',
      pasos: [
        'Every night a job compares Mercado Pago payments against what’s recorded.',
        'Anything that doesn’t match shows up in the cash view, with an alert on the dashboard.',
        'It gets matched with one click.',
      ],
      prueba: 'ClubAr: Mercado Pago notifications don’t always arrive, so the system goes looking for them.',
    },
  },
  {
    id: 'facturar-abonos',
    funcion: 'cobranza',
    industrias: ['servicios'],
    es: {
      titulo: 'Facturar los abonos solos y mandar la factura por mail',
      dolor: 'Todos los meses hay que entrar a ARCA, hacer una factura por cliente y mandarla a mano.',
      pasos: [
        'Entra el débito del abono.',
        'Se emite la factura electrónica en ARCA.',
        'El cliente la recibe por mail, con el PDF.',
      ],
      prueba: 'Nuestro propio CRM factura así los abonos de RUBRA y de ClubAr desde noviembre de 2026.',
    },
    en: {
      titulo: 'Invoice subscriptions automatically and email the invoice',
      dolor: 'Every month someone has to log into the tax portal, issue one invoice per client and send it by hand.',
      pasos: [
        'The subscription debit comes in.',
        'The electronic invoice is issued with the tax authority (ARCA).',
        'The client receives it by email, PDF attached.',
      ],
      prueba: 'Our own CRM has invoiced RUBRA’s and ClubAr’s subscriptions this way since November 2026.',
    },
  },
  {
    id: 'agente-whatsapp',
    funcion: 'atencion',
    industrias: [],
    es: {
      titulo: 'Responder el WhatsApp del negocio con un agente que conoce tus precios',
      dolor: 'Los mensajes llegan a cualquier hora, y el que no recibe respuesta rápida se va con otro.',
      pasos: [
        '23:40: entra un mensaje.',
        'El agente responde con la información del negocio: planes, precios, horarios.',
        'Si piden algo que no sabe o quieren hablar con alguien, avisa y deriva.',
        'Si el contacto no vuelve, le escribe de nuevo a los 3 días.',
        'Todo queda en el CRM, con el teléfono y la conversación.',
      ],
      prueba: 'Tomi, el agente que atiende el WhatsApp de RUBRA y de ClubAr.',
    },
    en: {
      titulo: 'Answer your business WhatsApp with an agent that knows your prices',
      dolor: 'Messages come in at all hours, and anyone who doesn’t get a quick answer goes elsewhere.',
      pasos: [
        '11:40 pm: a message comes in.',
        'The agent answers with the business’s information: plans, prices, hours.',
        'If they ask something it doesn’t know or want a person, it says so and hands off.',
        'If the contact goes quiet, it follows up after 3 days.',
        'Everything lands in the CRM, with the phone number and the conversation.',
      ],
      prueba: 'Tomi, the agent that answers WhatsApp for RUBRA and ClubAr.',
    },
  },
  {
    id: 'comentarios-redes',
    funcion: 'atencion',
    industrias: [],
    es: {
      titulo: 'Contestar los comentarios de Facebook e Instagram sin olvidarte ninguno',
      dolor: 'Los comentarios con preguntas se pierden entre notificaciones y quedan sin respuesta.',
      pasos: [
        'Llega un comentario o un mensaje de Messenger.',
        'El agente prepara un borrador de respuesta.',
        'Vos lo aprobás o lo corregís, y se publica.',
      ],
      prueba: 'El CRM de RUBRA, conectado a Meta desde noviembre de 2026.',
    },
    en: {
      titulo: 'Reply to every Facebook and Instagram comment',
      dolor: 'Comments with questions get buried in notifications and never get an answer.',
      pasos: [
        'A comment or Messenger message comes in.',
        'The agent drafts a reply.',
        'You approve or edit it, and it gets posted.',
      ],
      prueba: 'RUBRA’s CRM, connected to Meta since November 2026.',
    },
  },
  {
    id: 'pedidos-de-presupuesto',
    funcion: 'atencion',
    industrias: ['servicios'],
    es: {
      titulo: 'Recibir los pedidos de presupuesto con los datos completos',
      dolor: 'El cliente escribe "¿cuánto sale?" y hacen falta cinco mensajes para saber qué necesita.',
      pasos: [
        'El formulario pide ubicación, metros, tipo de trabajo y presupuesto.',
        'Llega un aviso por mail con todo ordenado.',
        'Se responde con un presupuesto en la primera vuelta.',
      ],
      prueba: 'Acacia Paisajismo, en Mendoza.',
    },
    en: {
      titulo: 'Get quote requests with all the details up front',
      dolor: 'The client writes "how much?" and it takes five messages to find out what they need.',
      pasos: [
        'The form asks for location, square meters, type of work and budget.',
        'An email alert arrives with everything in order.',
        'The reply is a quote, first time around.',
      ],
      prueba: 'Acacia Paisajismo, in Mendoza.',
    },
  },
  {
    id: 'pedidos-mayoristas',
    funcion: 'ventas',
    industrias: ['vinos', 'comercio'],
    es: {
      titulo: 'Tomar pedidos mayoristas con el precio de cada tipo de cliente',
      dolor: 'Los pedidos llegan por WhatsApp, y cada vinoteca o distribuidor tiene su precio, que hay que recordar.',
      pasos: [
        'El cliente entra al portal con su cuenta.',
        'Ve el catálogo con su lista de precios.',
        'Arma el pedido, que valida stock y precio.',
        'La bodega recibe el pedido listo para despachar.',
      ],
      prueba: 'Portal B2B que construimos para Desquiciado Wines.',
    },
    en: {
      titulo: 'Take wholesale orders with each customer type’s pricing',
      dolor: 'Orders come in over WhatsApp, and every wine shop or distributor has its own price to remember.',
      pasos: [
        'The customer logs into the portal.',
        'They see the catalog with their price list.',
        'They build the order, which checks stock and price.',
        'The winery receives the order ready to ship.',
      ],
      prueba: 'The B2B portal we built for Desquiciado Wines.',
    },
  },
  {
    id: 'catalogo-whatsapp',
    funcion: 'ventas',
    industrias: ['comercio'],
    es: {
      titulo: 'Catálogo online con pedido directo por WhatsApp',
      dolor: 'Un emprendimiento chico no necesita una tienda completa, pero sí que le pidan sin mandar fotos sueltas.',
      pasos: [
        'El cliente recorre el catálogo.',
        'Arma el pedido.',
        'Se abre WhatsApp con el pedido ya escrito.',
      ],
      prueba: 'Una marca de cosmética natural de Mendoza.',
    },
    en: {
      titulo: 'Online catalog with ordering straight to WhatsApp',
      dolor: 'A small brand doesn’t need a full store, but it does need orders without a pile of loose photos.',
      pasos: [
        'The customer browses the catalog.',
        'They build the order.',
        'WhatsApp opens with the order already written.',
      ],
      prueba: 'A natural cosmetics brand in Mendoza.',
    },
  },
  {
    id: 'disponibilidad-y-sena',
    funcion: 'ventas',
    industrias: ['turismo'],
    es: {
      titulo: 'Consultar disponibilidad con las condiciones claras',
      dolor: 'Cada consulta de fechas es una conversación nueva, y las condiciones se explican una y otra vez.',
      pasos: [
        'El huésped elige fechas y ve si hay lugar.',
        'Envía la consulta con las condiciones a la vista: estadía mínima, seña del 50 %.',
        'El dueño la recibe ordenada.',
      ],
      prueba: 'Unas cabañas con vista al dique en Potrerillos, Mendoza.',
    },
    en: {
      titulo: 'Check availability with the terms spelled out',
      dolor: 'Every date inquiry is a new conversation, and the terms get explained over and over.',
      pasos: [
        'The guest picks dates and sees if there’s room.',
        'They send the inquiry with the terms in view: minimum stay, 50% deposit.',
        'The owner receives it, organized.',
      ],
      prueba: 'A set of cabins overlooking the reservoir in Potrerillos, Mendoza.',
    },
  },
  {
    id: 'juez-de-pauta',
    funcion: 'ventas',
    industrias: [],
    es: {
      titulo: 'Saber qué anuncio trae clientes que pagan, no clics',
      dolor: 'Meta dice que el anuncio anda bien, pero nadie compra.',
      pasos: [
        '8:00: se cruza cada anuncio con las conversaciones reales, las altas y los pagos.',
        'Llega un mail con lo que conviene pausar y lo que conviene escalar.',
      ],
      prueba: 'Lo usamos todos los días para la pauta de ClubAr.',
    },
    en: {
      titulo: 'Know which ad brings paying customers, not clicks',
      dolor: 'Meta says the ad is doing well, but nobody buys.',
      pasos: [
        '8:00 am: each ad is matched against real conversations, sign-ups and payments.',
        'An email arrives with what to pause and what to scale.',
      ],
      prueba: 'We run it every day on ClubAr’s ad spend.',
    },
  },
  {
    id: 'guia-de-envio',
    funcion: 'operaciones',
    industrias: ['vinos', 'comercio'],
    es: {
      titulo: 'Cotizar el envío y sacar la guía sin salir del sistema',
      dolor: 'Por cada pedido hay que entrar a la web del transportista, cotizar, cargar los datos y copiar el número de seguimiento.',
      pasos: [
        'Se confirma el pedido.',
        'El sistema cotiza con el transportista y genera la guía.',
        'El cliente recibe el número de seguimiento.',
      ],
      prueba: 'Integración con Andesmar en el portal de Desquiciado Wines.',
    },
    en: {
      titulo: 'Quote shipping and generate the label without leaving the system',
      dolor: 'For every order someone logs into the carrier’s site, gets a quote, enters the details and copies the tracking number.',
      pasos: [
        'The order is confirmed.',
        'The system gets a quote from the carrier and generates the label.',
        'The customer receives the tracking number.',
      ],
      prueba: 'Andesmar integration in Desquiciado Wines’ portal.',
    },
  },
  {
    id: 'gastos-de-obra',
    funcion: 'operaciones',
    industrias: ['construccion'],
    es: {
      titulo: 'Controlar los gastos de cada obra en pesos y dólares',
      dolor: 'Los gastos viven en planillas, y nadie sabe cuánto queda del presupuesto de cada rubro.',
      pasos: [
        'El comprador carga el gasto con la foto del comprobante.',
        'El tesorero lo aprueba y sale de la billetera en pesos o en dólares.',
        'El presupuesto del rubro se actualiza.',
        'Los impuestos se calculan bien: IVA contenido, IIBB y Ganancias sobre el neto.',
      ],
      prueba: 'Una constructora de Mendoza.',
    },
    en: {
      titulo: 'Track each project’s spending in pesos and dollars',
      dolor: 'Spending lives in spreadsheets, and nobody knows how much is left in each budget line.',
      pasos: [
        'The buyer logs the expense with a photo of the receipt.',
        'The treasurer approves it and it comes out of the peso or dollar wallet.',
        'The budget line updates.',
        'Taxes are calculated correctly on the net amount.',
      ],
      prueba: 'A construction company in Mendoza.',
    },
  },
  {
    id: 'dejar-el-sistema-viejo',
    funcion: 'operaciones',
    industrias: [],
    es: {
      titulo: 'Dejar el Excel o el sistema viejo sin perder la historia',
      dolor: 'Cambiar de sistema da miedo, porque años de datos quedan atrapados en el anterior.',
      pasos: [
        'Se exporta lo que hay: Access, Excel o el sistema viejo.',
        'Se limpia y se importa, separando lo que no sirve.',
        'Se arranca con la historia completa.',
      ],
      prueba: 'Una constructora que venía de Access, y los padrones de socios que se importan a ClubAr.',
    },
    en: {
      titulo: 'Leave the spreadsheet or old system without losing your history',
      dolor: 'Switching systems is scary, because years of data are stuck in the old one.',
      pasos: [
        'Whatever exists gets exported: Access, Excel or the old system.',
        'It’s cleaned and imported, setting aside what’s useless.',
        'You start with your full history.',
      ],
      prueba: 'A construction company coming from Access, and the member lists imported into ClubAr.',
    },
  },
  {
    id: 'acceso-con-qr',
    funcion: 'operaciones',
    industrias: ['clubes'],
    es: {
      titulo: 'Controlar quién entra al club con QR y foto',
      dolor: 'En la puerta no hay forma de saber si quien entra es socio y está al día.',
      pasos: [
        'El socio muestra su QR desde la app.',
        'Una tablet fija lo escanea con la cámara frontal.',
        'Portería ve la foto y si está al día.',
      ],
      prueba: 'ClubAr, en producción desde noviembre de 2026.',
    },
    en: {
      titulo: 'Control who gets into the club with a QR code and photo',
      dolor: 'At the door there’s no way to know whether someone is a member in good standing.',
      pasos: [
        'The member shows their QR code in the app.',
        'A fixed tablet scans it with the front camera.',
        'The front desk sees the photo and whether they’re up to date.',
      ],
      prueba: 'ClubAr, live since November 2026.',
    },
  },
  {
    id: 'alerta-de-stock',
    funcion: 'operaciones',
    industrias: ['vinos', 'comercio'],
    es: {
      titulo: 'Enterarte antes de quedarte sin stock',
      dolor: 'El producto se agota y te enterás cuando un cliente no lo puede pedir.',
      pasos: [
        'Un pedido baja el stock por debajo del mínimo.',
        'Llega un mail de alerta.',
      ],
      prueba: 'Portal B2B de Desquiciado Wines.',
    },
    en: {
      titulo: 'Find out before you run out of stock',
      dolor: 'A product sells out and you find out when a customer can’t order it.',
      pasos: [
        'An order drops stock below the minimum.',
        'An alert email arrives.',
      ],
      prueba: 'Desquiciado Wines’ B2B portal.',
    },
  },
  {
    id: 'cargar-contenido-sin-depender',
    funcion: 'operaciones',
    industrias: ['comercio'],
    es: {
      titulo: 'Que tu equipo actualice la web sin depender de nadie',
      dolor: 'Cada cambio de producto o sucursal es un pedido a la agencia y una semana de espera.',
      pasos: [
        'Tu equipo entra al panel.',
        'Carga el producto o el punto de venta y lo marca como publicado.',
        'La web se actualiza sola.',
      ],
      prueba: 'Blue Sky y un fabricante de muebles de Mendoza que carga sus propios productos.',
    },
    en: {
      titulo: 'Let your team update the website on its own',
      dolor: 'Every product or location change is a request to the agency and a week of waiting.',
      pasos: [
        'Your team logs into the panel.',
        'They add the product or store location and mark it as published.',
        'The website updates itself.',
      ],
      prueba: 'Blue Sky and a furniture manufacturer in Mendoza that loads its own products.',
    },
  },
]
