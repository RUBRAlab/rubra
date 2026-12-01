// Página propia de cada caso de uso, para posicionar por búsquedas concretas. Solo los
// casos con detalle tienen URL; el resto queda como tarjeta en /casos-de-uso.
// Mismas reglas que data.ts: nada de cifras de resultado inventadas, clientes por rubro
// salvo los autorizados. Precios: los rangos públicos del artículo de precios del blog.

interface Texto {
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string[]
  incluye: string[]
  dondeLoHicimos: string
  costo: string
  faq: { pregunta: string; respuesta: string }[]
}

export interface Detalle {
  /** Slug de la URL, igual en los dos idiomas (como los casos). */
  slug: string
  /** Caso completo en /casos, si existe. */
  casoSlug?: string
  /** Link externo destacado en la sección de costo (ej. un producto propio). */
  externo?: { url: string; es: string; en: string }
  es: Texto
  en: Texto
}

export const DETALLES: Record<string, Detalle> = {
  'cobrar-cuotas-debito': {
    slug: 'cobrar-cuotas-club-debito-automatico',
    casoSlug: 'club-deportivo-cuotas',
    externo: { url: 'https://www.clubar.com.ar/para/cuanto-cuesta', es: 'Ver los planes de ClubAr', en: 'See ClubAr’s plans' },
    es: {
      metaTitle: 'Cobrar las cuotas del club por débito automático | RUBRA lab',
      metaDescription:
        'Cómo un club cobra las cuotas por débito de Mercado Pago, imputa cada pago solo y sabe quién debe sin perseguir socios por WhatsApp. Caso real con 193 socios.',
      h1: 'Cobrar las cuotas del club por débito automático y saber quién debe',
      intro: [
        'En la mayoría de los clubes de barrio la cobranza funciona así: el socio transfiere cuando se acuerda, manda el comprobante por WhatsApp y alguien de la comisión lo anota en una planilla. A fin de mes nadie sabe con certeza quién está al día, y el tesorero termina persiguiendo socios uno por uno.',
        'El problema no es que la gente no quiera pagar. Es que pagar depende de acordarse, y registrar el pago depende de que un voluntario cruce transferencias con nombres en su tiempo libre.',
        'Con el débito automático las dos cosas dejan de depender de alguien: el socio se adhiere una vez desde el celular, la cuota se cobra sola todos los meses y el pago queda imputado a su nombre sin que nadie lo cargue.',
      ],
      incluye: [
        'Padrón de socios con el estado de la cuota de cada uno, siempre al día.',
        'Cuotas del mes generadas con un botón, con los valores de cada actividad.',
        'Adhesión al débito de Mercado Pago desde el celular del socio.',
        'Imputación automática del pago y recibo para el socio.',
        'Lista de morosos con el recargo calculado, y la opción de no cobrarlo si pagó antes del vencimiento.',
        'Cobro en efectivo o por transferencia en la sede, registrado igual que un pago online.',
        'Control nocturno de pagos de Mercado Pago que entraron y no quedaron imputados.',
      ],
      dondeLoHicimos:
        'Lo construimos primero para el Club Deportivo Social Juan A. Pradere, un club de 86 años con 193 socios, en producción desde junio de 2026. De ese proyecto salió ClubAr, nuestro sistema para clubes, que ya usan clubes de distintas provincias con el débito automático activo.',
      costo:
        'Para un club no hace falta un desarrollo a medida: ClubAr ya lo resuelve, desde $28.000 por mes según la cantidad de socios (IVA incluido), con la puesta en marcha sin cargo y 30 días de prueba. Si tu institución necesita algo distinto, como una federación o una mutual, lo construimos a medida: un sistema de gestión lleva de 4 a 6 semanas y está entre USD 3.000 y 7.000.',
      faq: [
        {
          pregunta: '¿Qué pasa con los socios que pagan en efectivo?',
          respuesta: 'Se registra el cobro en la sede y queda imputado a su cuota igual que un pago online. El padrón muestra a todos al día, paguen como paguen.',
        },
        {
          pregunta: '¿Podemos traer el padrón que ya tenemos?',
          respuesta: 'Sí. Importamos el padrón desde una planilla de Excel o desde el archivo que exporte el sistema que usan hoy, así no se carga nadie a mano.',
        },
        {
          pregunta: '¿Y si un socio pagó a tiempo pero el pago se cargó tarde?',
          respuesta: 'Se carga con la fecha real en que pagó. Si fue antes del vencimiento, el sistema no le aplica el recargo.',
        },
      ],
    },
    en: {
      metaTitle: 'Collect club membership fees by direct debit | RUBRA lab',
      metaDescription:
        'How a club collects fees by Mercado Pago direct debit, matches every payment automatically and knows who owes what without chasing members. Real case with 193 members.',
      h1: 'Collect club membership fees by direct debit and know who owes what',
      intro: [
        'In most neighborhood clubs, collections work like this: members transfer money when they remember, send the receipt on WhatsApp, and someone on the board writes it down in a spreadsheet. At the end of the month nobody knows for sure who is up to date, and the treasurer ends up chasing members one by one.',
        'The problem isn’t that people don’t want to pay. It’s that paying depends on remembering, and recording the payment depends on a volunteer matching transfers to names in their spare time.',
        'With direct debit, neither depends on anyone: members sign up once from their phone, the fee is charged automatically every month, and the payment is matched to their name without anyone entering it.',
      ],
      incluye: [
        'A member list showing each member’s fee status, always up to date.',
        'Monthly fees generated with one button, using each activity’s price.',
        'Mercado Pago direct debit sign-up from the member’s phone.',
        'Automatic payment matching and a receipt for the member.',
        'An overdue list with the late fee calculated, and the option to skip it if they paid before the due date.',
        'Cash or transfer payments at the club, recorded just like an online payment.',
        'A nightly check for Mercado Pago payments that came in but weren’t matched.',
      ],
      dondeLoHicimos:
        'We first built it for Club Deportivo Social Juan A. Pradere, an 86-year-old club with 193 members, live since June 2026. That project became ClubAr, our system for clubs, already used by clubs in several Argentine provinces with direct debit running.',
      costo:
        'A club doesn’t need custom development: ClubAr already covers this, from ARS 28,000 per month depending on the number of members (VAT included), with free setup and a 30-day trial. If your organization needs something different, like a federation or a mutual association, we build it custom: a management system takes 4 to 6 weeks and costs between USD 3,000 and 7,000.',
      faq: [
        {
          pregunta: 'What about members who pay in cash?',
          respuesta: 'The payment is recorded at the club and matched to their fee just like an online payment. The member list shows everyone as up to date, however they pay.',
        },
        {
          pregunta: 'Can we bring the member list we already have?',
          respuesta: 'Yes. We import it from an Excel spreadsheet or from the file your current system exports, so nobody has to be entered by hand.',
        },
        {
          pregunta: 'What if a member paid on time but it was logged late?',
          respuesta: 'It’s logged with the actual payment date. If that was before the due date, the system doesn’t charge the late fee.',
        },
      ],
    },
  },
  'gastos-de-obra': {
    slug: 'control-de-gastos-de-obra',
    casoSlug: 'constructora-control-de-caja-por-obra',
    es: {
      metaTitle: 'Sistema para controlar los gastos de obra en pesos y dólares | RUBRA lab',
      metaDescription:
        'Cada gasto de obra cargado con su comprobante, aprobado por el tesorero y descontado del presupuesto del rubro, en pesos o en dólares. Caso real de una constructora de Mendoza.',
      h1: 'Controlar los gastos de cada obra en pesos y dólares',
      intro: [
        'Una constructora maneja varias obras a la vez, cada una con su presupuesto, su gente comprando materiales y su plata moviéndose entre cuentas en pesos y en dólares. Casi siempre eso se lleva en planillas o en apps que no se hablan entre sí.',
        'El resultado es conocido: cada comprador anota lo que gasta por su cuenta, el tesorero se entera tarde de qué se cargó contra qué obra, y nadie puede decir con certeza cuánto queda del presupuesto de cada rubro hasta que ya se pasó.',
        'La solución no es controlar más a la gente. Es que exista un solo lugar donde cada gasto se carga con su comprobante, alguien lo aprueba y recién ahí se descuenta del presupuesto.',
      ],
      incluye: [
        'Carga del gasto desde el celular, con la foto del comprobante sacada en la obra.',
        'Aprobación del tesorero, o rechazo con el motivo a la vista.',
        'Billeteras en pesos y en dólares, con el saldo calculado en el momento.',
        'Presupuesto por obra y por rubro, con lo comprometido separado de lo pagado.',
        'Impuestos bien calculados: IVA contenido en el monto, IIBB y Ganancias sobre el neto.',
        'Una vista para el contador con los comprobantes del período, lista para exportar.',
        'Migración del historial del sistema anterior, sin perder movimientos viejos.',
      ],
      dondeLoHicimos:
        'Una constructora de Mendoza que llevaba la caja de sus obras en una base de Access y otra app aparte. El sistema está en producción, con el historial migrado y el flujo de aprobación funcionando de punta a punta.',
      costo:
        'Es un sistema de gestión a medida: lleva de 4 a 6 semanas y está entre USD 3.000 y 7.000, según el alcance. El precio se cierra antes de empezar, no se cobra por hora.',
      faq: [
        {
          pregunta: '¿Se puede cargar un gasto desde la obra, sin computadora?',
          respuesta: 'Sí. Está pensado para el celular, porque el que saca la foto del comprobante está parado en la obra, no en una oficina.',
        },
        {
          pregunta: '¿Qué pasa con los datos del sistema que usamos hoy?',
          respuesta: 'Se migran. Exportamos lo que hay, lo limpiamos separando lo que no sirve y arrancan con la historia completa.',
        },
        {
          pregunta: '¿El contador tiene acceso?',
          respuesta: 'Tiene una vista propia con los comprobantes del período que necesita, sin pedirle nada a nadie y sin poder modificar los movimientos.',
        },
      ],
    },
    en: {
      metaTitle: 'System to track construction spending in pesos and dollars | RUBRA lab',
      metaDescription:
        'Every construction expense logged with its receipt, approved by the treasurer and deducted from the budget line, in pesos or dollars. Real case from a construction company in Mendoza.',
      h1: 'Track each construction project’s spending in pesos and dollars',
      intro: [
        'A construction company runs several projects at once, each with its own budget, its own people buying materials and money moving between peso and dollar accounts. Almost always that lives in spreadsheets or apps that don’t talk to each other.',
        'The result is familiar: each buyer logs spending on their own, the treasurer finds out late what was charged to which project, and nobody can say for sure how much is left in each budget line until it’s already over.',
        'The fix isn’t watching people more closely. It’s having a single place where every expense is logged with its receipt, someone approves it, and only then is it deducted from the budget.',
      ],
      incluye: [
        'Expenses logged from a phone, with a photo of the receipt taken on site.',
        'Treasurer approval, or rejection with the reason visible.',
        'Peso and dollar wallets, with the balance calculated on the spot.',
        'Budget by project and by line item, with committed spending separate from paid.',
        'Taxes calculated correctly on the net amount.',
        'An accountant view with the period’s receipts, ready to export.',
        'Migration of the old system’s history, without losing past transactions.',
      ],
      dondeLoHicimos:
        'A construction company in Mendoza that ran its projects’ cash in an Access database plus a separate app. The system is live, with the history migrated and the approval flow working end to end.',
      costo:
        'It’s a custom management system: it takes 4 to 6 weeks and costs between USD 3,000 and 7,000, depending on scope. The price is fixed before we start, not billed by the hour.',
      faq: [
        {
          pregunta: 'Can expenses be logged on site, without a computer?',
          respuesta: 'Yes. It’s built for phones, because whoever takes the photo of the receipt is standing on the site, not in an office.',
        },
        {
          pregunta: 'What happens to the data in the system we use today?',
          respuesta: 'It gets migrated. We export what’s there, clean it up, set aside what’s useless, and you start with your full history.',
        },
        {
          pregunta: 'Does the accountant get access?',
          respuesta: 'They get their own view with the receipts for the period they need, without asking anyone and without being able to change transactions.',
        },
      ],
    },
  },
}

export const detallePorSlug = (slug: string) => {
  const id = Object.keys(DETALLES).find((k) => DETALLES[k].slug === slug)
  return id ? { id, detalle: DETALLES[id] } : undefined
}
