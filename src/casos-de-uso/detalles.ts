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
  'perdonar-recargo': {
    slug: 'no-cobrar-recargo-si-pago-a-tiempo',
    externo: { url: 'https://www.clubar.com.ar/para/cuanto-cuesta', es: 'Ver los planes de ClubAr', en: 'See ClubAr’s plans' },
    es: {
      metaTitle: 'Recargo de cuota: no cobrarlo si el socio pagó a tiempo | RUBRA lab',
      metaDescription:
        'Cuando el socio transfiere antes del vencimiento pero el pago se carga después, el sistema no le cobra recargo. Cómo funciona en clubes que usan ClubAr.',
      h1: 'No cobrarle recargo al socio que pagó a tiempo pero avisó tarde',
      intro: [
        'Pasa todos los meses: el socio transfiere el día 8, la cuota vence el 10 y el comprobante llega por WhatsApp el 14. Para cuando alguien de la comisión lo carga, el sistema ya le aplicó el recargo.',
        'Después viene el reclamo, la discusión y alguien que tiene que anular el recargo a mano. El socio cumplió y el club quedó mal.',
        'La solución es simple: que el cobro se cargue con la fecha en que el socio pagó, no con la fecha en que alguien lo registró, y que el sistema decida el recargo con esa fecha.',
      ],
      incluye: [
        'Carga del cobro con la fecha real de pago, desde la ficha del socio o desde la lista de morosos.',
        'Recargo calculado con esa fecha: si pagó antes del vencimiento, no se aplica.',
        'Recargo en uno o dos escalones, por ejemplo 10 % desde el día 11 y 20 % desde el 21.',
        'Permiso específico para cargar cobros con fecha anterior, para que no lo use cualquiera.',
        'Corrección del monto de una cuota impaga desde la ficha, sin borrarla.',
      ],
      dondeLoHicimos:
        'Es parte de ClubAr, nuestro sistema para clubes, en producción desde noviembre de 2026. Salió de un pedido concreto de uno de los clubes que lo usan.',
      costo:
        'Viene incluido en ClubAr, que cuesta desde $28.000 por mes según la cantidad de socios (IVA incluido), con la puesta en marcha sin cargo y 30 días de prueba.',
      faq: [
        {
          pregunta: '¿Cualquiera puede cargar un cobro con fecha anterior?',
          respuesta: 'No. Es un permiso aparte que se le da a quien corresponda, por ejemplo al tesorero. El resto de los roles carga cobros con la fecha del día.',
        },
        {
          pregunta: '¿Se puede tener más de un recargo?',
          respuesta: 'Sí. Se puede configurar un segundo escalón que reemplaza al primero a partir de un día del mes, siempre calculado sobre el monto original.',
        },
      ],
    },
    en: {
      metaTitle: 'Late fees: skip them when the member paid on time | RUBRA lab',
      metaDescription:
        'When a member pays before the due date but the payment is logged later, the system doesn’t charge a late fee. How it works for clubs that use ClubAr.',
      h1: 'Skip the late fee for members who paid on time but reported it late',
      intro: [
        'It happens every month: the member transfers on the 8th, the fee is due on the 10th, and the receipt arrives on WhatsApp on the 14th. By the time someone on the board logs it, the system has already added the late fee.',
        'Then comes the complaint, the argument, and someone who has to remove the fee by hand. The member did their part and the club looks bad.',
        'The fix is simple: log the payment with the date the member actually paid, not the date someone recorded it, and let the system decide the late fee based on that date.',
      ],
      incluye: [
        'Payments logged with the real payment date, from the member’s profile or the overdue list.',
        'Late fee calculated from that date: if they paid before the due date, it isn’t applied.',
        'Late fees in one or two tiers, for example 10% from the 11th and 20% from the 21st.',
        'A specific permission for back-dated payments, so not everyone can use it.',
        'Correcting the amount of an unpaid fee from the profile, without deleting it.',
      ],
      dondeLoHicimos:
        'It’s part of ClubAr, our system for clubs, live since November 2026. It came from a specific request by one of the clubs that use it.',
      costo:
        'It’s included in ClubAr, which costs from ARS 28,000 per month depending on the number of members (VAT included), with free setup and a 30-day trial.',
      faq: [
        {
          pregunta: 'Can anyone log a back-dated payment?',
          respuesta: 'No. It’s a separate permission given to the right person, for example the treasurer. Other roles log payments with today’s date.',
        },
        {
          pregunta: 'Can there be more than one late fee?',
          respuesta: 'Yes. A second tier can replace the first from a given day of the month, always calculated on the original amount.',
        },
      ],
    },
  },
  'pagos-sin-imputar': {
    slug: 'pagos-mercado-pago-sin-imputar',
    es: {
      metaTitle: 'Encontrar pagos de Mercado Pago sin imputar | RUBRA lab',
      metaDescription:
        'Un control automático compara cada noche los cobros de Mercado Pago con lo registrado y te muestra la plata que entró y nadie imputó. Así la caja cierra.',
      h1: 'Encontrar los pagos de Mercado Pago que entraron y nadie imputó',
      intro: [
        'Mercado Pago avisa cada cobro con una notificación a tu sistema. La mayoría de las veces llega. Algunas veces no, o llega antes de que el cliente esté vinculado, y el pago queda cobrado pero sin imputar.',
        'Desde afuera no se nota: el cliente pagó y la plata está en la cuenta. El problema aparece a fin de mes, cuando la caja no cierra y alguien tiene que revisar movimiento por movimiento para encontrar la diferencia.',
        'En vez de confiar solo en el aviso, un proceso consulta a Mercado Pago todas las noches y compara lo cobrado con lo registrado. Lo que no coincide queda a la vista.',
      ],
      incluye: [
        'Consulta automática a Mercado Pago todas las noches.',
        'Comparación de cada cobro con las deudas y los registros del sistema.',
        'Lista de pagos sin imputar en la vista de caja, con el monto, la fecha y el pagador.',
        'Aviso en la pantalla de inicio cuando hay pagos pendientes de imputar.',
        'Imputación con un clic a la cuota o la deuda que corresponde.',
        'Reenvío manual de avisos de Mercado Pago que no llegaron.',
      ],
      dondeLoHicimos:
        'En ClubAr, nuestro sistema para clubes. Los avisos de las suscripciones de Mercado Pago no siempre llegaban, así que construimos este control para no depender de ellos.',
      costo:
        'En ClubAr viene incluido, desde $28.000 por mes según la cantidad de socios. Si tu negocio cobra por Mercado Pago con otro sistema, sumar este control es una automatización de un proceso: lleva de 1 a 3 semanas y está entre USD 1.000 y 3.000.',
      faq: [
        {
          pregunta: '¿Por qué no llegan algunos avisos de Mercado Pago?',
          respuesta: 'Las notificaciones pueden fallar o llegar en un momento en que el sistema todavía no puede asociarlas a un cliente. Por eso conviene un control propio que no dependa de ellas.',
        },
        {
          pregunta: '¿Sirve si no usamos ClubAr?',
          respuesta: 'Sí. El control se puede sumar a cualquier sistema que registre cobros de Mercado Pago, siempre que tenga acceso a la cuenta por su API.',
        },
      ],
    },
    en: {
      metaTitle: 'Find unmatched Mercado Pago payments | RUBRA lab',
      metaDescription:
        'An automatic check compares Mercado Pago payments with your records every night and shows you money that came in and was never matched. So the books close.',
      h1: 'Find Mercado Pago payments that came in and were never matched',
      intro: [
        'Mercado Pago reports each payment to your system with a notification. Most of the time it arrives. Sometimes it doesn’t, or it arrives before the customer is linked, and the payment is collected but never matched.',
        'From the outside you can’t tell: the customer paid and the money is in the account. The problem shows up at month end, when the books don’t close and someone has to go through transaction by transaction to find the gap.',
        'Instead of relying only on the notification, a job queries Mercado Pago every night and compares what was collected with what was recorded. Anything that doesn’t match is put in front of you.',
      ],
      incluye: [
        'An automatic Mercado Pago check every night.',
        'Each payment compared against the balances and records in the system.',
        'A list of unmatched payments in the cash view, with amount, date and payer.',
        'An alert on the dashboard when there are payments to match.',
        'One-click matching to the right fee or balance.',
        'Manual replay of Mercado Pago notifications that never arrived.',
      ],
      dondeLoHicimos:
        'In ClubAr, our system for clubs. Mercado Pago subscription notifications didn’t always arrive, so we built this check to stop depending on them.',
      costo:
        'It’s included in ClubAr, from ARS 28,000 per month depending on the number of members. If your business collects through Mercado Pago with another system, adding this check is a single-process automation: 1 to 3 weeks, between USD 1,000 and 3,000.',
      faq: [
        {
          pregunta: 'Why do some Mercado Pago notifications not arrive?',
          respuesta: 'Notifications can fail or arrive when the system can’t yet link them to a customer. That’s why it pays to have your own check that doesn’t depend on them.',
        },
        {
          pregunta: 'Does it work if we don’t use ClubAr?',
          respuesta: 'Yes. The check can be added to any system that records Mercado Pago payments, as long as it has API access to the account.',
        },
      ],
    },
  },
  'facturar-abonos': {
    slug: 'facturacion-automatica-abonos-arca',
    es: {
      metaTitle: 'Facturación automática de abonos en ARCA | RUBRA lab',
      metaDescription:
        'Cuando entra el débito de un abono, se emite la factura electrónica en ARCA y le llega al cliente por mail con el PDF. Sin entrar al portal todos los meses.',
      h1: 'Facturar los abonos solos y mandar la factura por mail',
      intro: [
        'Si tu negocio cobra abonos mensuales, ya conocés la rutina: a principio de mes entrás a ARCA, hacés una factura por cliente, la descargás y la mandás por mail. Con diez clientes es media mañana; con cincuenta, un día perdido.',
        'Además es el tipo de tarea donde se cuelan errores: un CUIT mal copiado, un mes facturado dos veces, un cliente al que nunca le llegó la factura.',
        'Si el cobro ya entra por débito automático, la factura puede salir sola con los datos que el sistema ya tiene.',
      ],
      incluye: [
        'Datos fiscales de cada cliente guardados una vez: razón social, CUIT y condición frente al IVA.',
        'Emisión de la factura electrónica en ARCA por web service, con su CAE.',
        'PDF de la factura generado y enviado por mail al cliente.',
        'Una factura que puede cubrir varios cobros del mismo cliente, o el pago anual.',
        'Registro de cada factura junto al cobro que la originó.',
        'Envío desde la dirección de tu negocio, no desde una casilla genérica.',
      ],
      dondeLoHicimos:
        'Nuestro propio CRM factura así los abonos de RUBRA desde noviembre de 2026, con factura C, y también los abonos de los clubes que usan ClubAr, desde la dirección de facturación de ClubAr.',
      costo:
        'Es la automatización de un proceso: lleva de 1 a 3 semanas y está entre USD 1.000 y 3.000. Hace falta tener el certificado digital de ARCA y un punto de venta habilitado para web service.',
      faq: [
        {
          pregunta: '¿Qué tipo de factura emite?',
          respuesta: 'La que corresponde a tu condición frente al IVA. Nosotros, como monotributistas, emitimos factura C; para un responsable inscripto se configura A o B según el cliente.',
        },
        {
          pregunta: '¿Necesito cambiar cómo cobro?',
          respuesta: 'No necesariamente. Funciona mejor con débito automático, pero la factura también se puede disparar cuando registrás un cobro por transferencia.',
        },
      ],
    },
    en: {
      metaTitle: 'Automatic subscription invoicing with ARCA | RUBRA lab',
      metaDescription:
        'When a subscription debit comes in, the electronic invoice is issued with ARCA (Argentina’s tax authority) and emailed to the client as a PDF. No portal visits every month.',
      h1: 'Invoice subscriptions automatically and email the invoice',
      intro: [
        'If your business charges monthly subscriptions, you know the routine: at the start of the month you log into ARCA, issue one invoice per client, download it and email it. With ten clients that’s half a morning; with fifty, a lost day.',
        'It’s also the kind of task where mistakes slip in: a mistyped tax ID, a month invoiced twice, a client who never got the invoice.',
        'If the payment already comes in by direct debit, the invoice can go out on its own using data the system already has.',
      ],
      incluye: [
        'Each client’s tax details stored once: legal name, tax ID and VAT status.',
        'Electronic invoice issued with ARCA via web service, with its authorization code.',
        'Invoice PDF generated and emailed to the client.',
        'One invoice can cover several payments from the same client, or an annual payment.',
        'Each invoice recorded next to the payment that triggered it.',
        'Sent from your business’s address, not a generic mailbox.',
      ],
      dondeLoHicimos:
        'Our own CRM has invoiced RUBRA’s subscriptions this way since November 2026, and also the subscriptions of the clubs that use ClubAr, from ClubAr’s billing address.',
      costo:
        'It’s a single-process automation: 1 to 3 weeks, between USD 1,000 and 3,000. You need ARCA’s digital certificate and a point of sale enabled for web service.',
      faq: [
        {
          pregunta: 'What type of invoice does it issue?',
          respuesta: 'Whatever matches your VAT status. As a small taxpayer we issue type C invoices; for a VAT-registered business it’s set to A or B depending on the client.',
        },
        {
          pregunta: 'Do I need to change how I collect?',
          respuesta: 'Not necessarily. It works best with direct debit, but the invoice can also be triggered when you log a bank transfer.',
        },
      ],
    },
  },
  'agente-whatsapp': {
    slug: 'agente-ia-whatsapp-para-negocios',
    es: {
      metaTitle: 'Agente de IA para el WhatsApp de tu negocio | RUBRA lab',
      metaDescription:
        'Un agente que responde el WhatsApp con la información real de tu negocio, deriva a una persona cuando hace falta y deja todo registrado en el CRM.',
      h1: 'Responder el WhatsApp del negocio con un agente que conoce tus precios',
      intro: [
        'Los mensajes llegan a cualquier hora: a la noche, el fin de semana, mientras estás atendiendo a otro cliente. El que pregunta un precio y no recibe respuesta en un rato le escribe a otro.',
        'Un bot de menú con opciones numeradas no alcanza, porque la gente escribe como habla. Y contestar todo vos significa no hacer otra cosa.',
        'Un agente de IA bien armado responde con la información real de tu negocio, sabe cuándo no sabe y le pasa la conversación a una persona. No inventa precios ni promete lo que no podés cumplir.',
      ],
      incluye: [
        'Respuestas con la información de tu negocio: productos o planes, precios, horarios, cómo se compra.',
        'Espera a que la persona termine de escribir y contesta una sola vez, en mensajes cortos.',
        'Derivación a una persona ante cobros, quejas, pedidos de hablar con alguien o dudas que no sabe responder, con aviso por mail.',
        'Seguimiento automático si el contacto deja de responder.',
        'Cada conversación guardada en el CRM, con el teléfono y la historia del contacto.',
        'Audios y archivos adjuntos recibidos y registrados.',
        'Base de conocimiento que actualizás cuando cambia un precio o un plan.',
      ],
      dondeLoHicimos:
        'Tomi atiende el WhatsApp de RUBRA y de ClubAr, en producción. Le escriben dueños de negocios y dirigentes de clubes, y cuando algo excede lo que sabe, nos lo pasa a nosotros.',
      costo:
        'La puesta en marcha es la automatización de un proceso: lleva de 1 a 3 semanas y está entre USD 1.000 y 3.000. Aparte hay un costo mensual por el uso de la IA y de la API de WhatsApp, que depende de la cantidad de mensajes. Para clubes existe como adicional de ClubAr.',
      faq: [
        {
          pregunta: '¿Necesito cambiar mi número de WhatsApp?',
          respuesta: 'El agente usa la API oficial de WhatsApp Business. Se puede conectar el número que ya usás, aunque ese número deja de funcionar en la app común del celular. Lo vemos caso por caso.',
        },
        {
          pregunta: '¿Qué pasa si el agente no sabe algo?',
          respuesta: 'Lo dice, avisa que una persona va a responder y te manda la conversación por mail con un borrador. No inventa respuestas.',
        },
        {
          pregunta: '¿Puedo ver lo que respondió?',
          respuesta: 'Sí. Todas las conversaciones quedan en el CRM, ordenadas por contacto, con cada mensaje del cliente y del agente.',
        },
      ],
    },
    en: {
      metaTitle: 'AI agent for your business WhatsApp | RUBRA lab',
      metaDescription:
        'An agent that answers WhatsApp with your business’s real information, hands off to a person when needed and logs everything in the CRM.',
      h1: 'Answer your business WhatsApp with an agent that knows your prices',
      intro: [
        'Messages come in at all hours: at night, on weekends, while you’re with another customer. Someone who asks for a price and doesn’t hear back soon writes to someone else.',
        'A menu bot with numbered options isn’t enough, because people write the way they talk. And answering everything yourself means doing nothing else.',
        'A well-built AI agent answers with your business’s real information, knows when it doesn’t know and hands the conversation to a person. It doesn’t make up prices or promise what you can’t deliver.',
      ],
      incluye: [
        'Answers with your business’s information: products or plans, prices, hours, how to buy.',
        'Waits for the person to finish typing and replies once, in short messages.',
        'Hands off to a person for payments, complaints, requests to talk to someone or questions it can’t answer, with an email alert.',
        'Automatic follow-up if the contact goes quiet.',
        'Every conversation saved in the CRM, with the phone number and the contact’s history.',
        'Voice notes and attachments received and logged.',
        'A knowledge base you update when a price or plan changes.',
      ],
      dondeLoHicimos:
        'Tomi answers WhatsApp for RUBRA and ClubAr, in production. Business owners and club officials write to it, and when something goes beyond what it knows, it passes it to us.',
      costo:
        'Setup is a single-process automation: 1 to 3 weeks, between USD 1,000 and 3,000. On top of that there’s a monthly cost for AI and WhatsApp API usage, which depends on message volume. For clubs it’s available as a ClubAr add-on.',
      faq: [
        {
          pregunta: 'Do I need to change my WhatsApp number?',
          respuesta: 'The agent uses the official WhatsApp Business API. Your current number can be connected, though it stops working in the regular phone app. We look at it case by case.',
        },
        {
          pregunta: 'What if the agent doesn’t know something?',
          respuesta: 'It says so, lets them know a person will reply and emails you the conversation with a draft. It doesn’t make up answers.',
        },
        {
          pregunta: 'Can I see what it replied?',
          respuesta: 'Yes. Every conversation is in the CRM, organized by contact, with each message from the customer and the agent.',
        },
      ],
    },
  },
  'comentarios-redes': {
    slug: 'responder-comentarios-facebook-instagram',
    es: {
      metaTitle: 'Responder los comentarios de Facebook e Instagram | RUBRA lab',
      metaDescription:
        'Cada comentario o mensaje de Messenger llega a un solo lugar con un borrador de respuesta. Vos lo aprobás o lo corregís y se publica. Ninguna pregunta queda sin contestar.',
      h1: 'Contestar los comentarios de Facebook e Instagram sin olvidarte ninguno',
      intro: [
        'Un anuncio que funciona genera comentarios: "¿precio?", "¿hacen envíos?", "¿dónde están?". Cada uno es un cliente posible, y cada uno queda enterrado entre las notificaciones del día.',
        'Responder tarde es casi igual que no responder. Y responder todo a mano, en tres aplicaciones distintas, es un trabajo que nadie tiene asignado.',
        'La idea es juntar todo en un solo lugar y que el borrador ya esté escrito. A vos te queda leer, ajustar si hace falta y aprobar.',
      ],
      incluye: [
        'Comentarios de las publicaciones y mensajes de Messenger en una sola bandeja.',
        'Borrador de respuesta escrito por un agente con la información de tu negocio.',
        'Aprobación antes de publicar: nada sale sin que lo veas.',
        'Corrección del borrador en el momento, si querés cambiar algo.',
        'Cada contacto registrado en el CRM, junto a sus mensajes de WhatsApp si los hay.',
        'Conexión con Meta mediante una app aprobada, sin compartir contraseñas.',
      ],
      dondeLoHicimos:
        'En el CRM de RUBRA, conectado a Meta desde noviembre de 2026. Lo usamos para los comentarios de las campañas de ClubAr y de nuestras propias marcas.',
      costo:
        'Es la automatización de un proceso: lleva de 1 a 3 semanas y está entre USD 1.000 y 3.000, más el costo mensual por el uso de la IA, que depende de la cantidad de comentarios.',
      faq: [
        {
          pregunta: '¿El agente publica solo?',
          respuesta: 'No. Prepara el borrador y espera tu aprobación. Así ninguna respuesta pública sale sin que alguien del negocio la haya leído.',
        },
        {
          pregunta: '¿Funciona con Instagram?',
          respuesta: 'Hoy lo tenemos funcionando con Facebook y Messenger. Instagram usa la misma conexión de Meta, y lo revisamos según cómo esté vinculada tu cuenta.',
        },
      ],
    },
    en: {
      metaTitle: 'Reply to every Facebook and Instagram comment | RUBRA lab',
      metaDescription:
        'Every comment or Messenger message lands in one place with a draft reply. You approve or edit it and it gets posted. No question goes unanswered.',
      h1: 'Reply to every Facebook and Instagram comment',
      intro: [
        'An ad that works gets comments: "price?", "do you ship?", "where are you?". Each one is a potential customer, and each one gets buried in the day’s notifications.',
        'Answering late is almost the same as not answering. And answering everything by hand, across three different apps, is a job nobody is assigned to.',
        'The idea is to bring it all into one place with the draft already written. All that’s left for you is to read, adjust if needed and approve.',
      ],
      incluye: [
        'Post comments and Messenger messages in a single inbox.',
        'A draft reply written by an agent with your business’s information.',
        'Approval before posting: nothing goes out without you seeing it.',
        'Edit the draft on the spot if you want to change something.',
        'Every contact logged in the CRM, alongside their WhatsApp messages if any.',
        'Connected to Meta through an approved app, without sharing passwords.',
      ],
      dondeLoHicimos:
        'In RUBRA’s CRM, connected to Meta since November 2026. We use it for comments on ClubAr’s campaigns and our own brands.',
      costo:
        'It’s a single-process automation: 1 to 3 weeks, between USD 1,000 and 3,000, plus a monthly AI usage cost that depends on comment volume.',
      faq: [
        {
          pregunta: 'Does the agent post on its own?',
          respuesta: 'No. It drafts the reply and waits for your approval. That way no public reply goes out without someone from the business reading it.',
        },
        {
          pregunta: 'Does it work with Instagram?',
          respuesta: 'Today we run it on Facebook and Messenger. Instagram uses the same Meta connection, and we review it based on how your account is linked.',
        },
      ],
    },
  },
  'pedidos-de-presupuesto': {
    slug: 'formulario-pedido-de-presupuesto',
    casoSlug: 'acacia-paisajismo',
    es: {
      metaTitle: 'Formulario de pedido de presupuesto con los datos completos | RUBRA lab',
      metaDescription:
        'Un formulario que pide ubicación, metros, tipo de trabajo y presupuesto, y te manda la consulta ordenada por mail. Para responder con un presupuesto en la primera vuelta.',
      h1: 'Recibir los pedidos de presupuesto con los datos completos',
      intro: [
        'El mensaje típico dice "hola, ¿cuánto sale?". Para responder hacen falta la ubicación, el tamaño, qué tipo de trabajo es y cuánto quiere gastar. Son cinco mensajes de ida y vuelta, y en el medio la persona se enfría.',
        'En un servicio a medida, como paisajismo, una obra o un estudio profesional, no se puede dar un precio sin esos datos. Pero se pueden pedir todos juntos, antes del primer contacto.',
        'Un formulario bien pensado filtra al que solo curiosea y le da al que está decidido una forma rápida de explicar lo que necesita.',
      ],
      incluye: [
        'Formulario con los datos que tu servicio necesita para cotizar: ubicación, metros, tipo de trabajo, presupuesto, mensaje.',
        'Aviso por mail con la consulta ordenada, lista para responder.',
        'Respuesta automática al cliente confirmando que la consulta llegó.',
        'Botón de WhatsApp para el que prefiere escribir.',
        'Página de servicios y obras para que el cliente llegue sabiendo qué hacés.',
        'Cada consulta también se puede registrar en una planilla o en un CRM.',
      ],
      dondeLoHicimos:
        'En el sitio de Acacia Paisajismo, un estudio de paisajismo de Gran Mendoza. El formulario está probado de punta a punta: envío real desde el sitio y mail recibido.',
      costo:
        'Va dentro de un sitio institucional: lleva de 2 a 3 semanas y está entre USD 1.000 y 2.500. Si ya tenés sitio, el formulario solo es una tarea mucho más chica.',
      faq: [
        {
          pregunta: '¿Los pedidos se pueden guardar en una planilla o un CRM?',
          respuesta: 'Sí. Además del mail, cada consulta se puede registrar en una planilla o en un CRM para hacer seguimiento.',
        },
        {
          pregunta: '¿No asusta pedir tantos datos?',
          respuesta: 'Se piden los mínimos para cotizar y el resto es opcional. El que está decidido los completa; el que solo curiosea, igual puede escribir por WhatsApp.',
        },
      ],
    },
    en: {
      metaTitle: 'Quote request form with all the details up front | RUBRA lab',
      metaDescription:
        'A form that asks for location, square meters, type of work and budget, and emails you an organized request. So you can reply with a quote the first time.',
      h1: 'Get quote requests with all the details up front',
      intro: [
        'The typical message says "hi, how much?". To answer you need the location, the size, the type of work and how much they want to spend. That’s five back-and-forth messages, and somewhere in between the person cools off.',
        'For custom services like landscaping, construction or a professional practice, you can’t quote without that data. But you can ask for all of it at once, before the first contact.',
        'A well-designed form filters out casual browsers and gives people who are ready a quick way to explain what they need.',
      ],
      incluye: [
        'A form with what your service needs to quote: location, square meters, type of work, budget, message.',
        'An email alert with the request organized and ready to answer.',
        'An automatic reply to the customer confirming the request arrived.',
        'A WhatsApp button for people who prefer to message.',
        'Services and portfolio pages so customers arrive knowing what you do.',
        'Each request can also be logged in a spreadsheet or a CRM.',
      ],
      dondeLoHicimos:
        'On the website of Acacia Paisajismo, a landscaping studio in Greater Mendoza. The form is tested end to end: a real submission from the site and the email received.',
      costo:
        'It’s part of a company website: 2 to 3 weeks, between USD 1,000 and 2,500. If you already have a site, the form alone is a much smaller job.',
      faq: [
        {
          pregunta: 'Can requests be saved to a spreadsheet or CRM?',
          respuesta: 'Yes. Besides the email, each request can be logged in a spreadsheet or a CRM for follow-up.',
        },
        {
          pregunta: 'Doesn’t asking for that much scare people off?',
          respuesta: 'Only the minimum needed to quote is required and the rest is optional. People who are ready fill it in; casual browsers can still message on WhatsApp.',
        },
      ],
    },
  },
  'pedidos-mayoristas': {
    slug: 'portal-pedidos-mayoristas-b2b',
    casoSlug: 'portal-b2b-bodega',
    es: {
      metaTitle: 'Portal de pedidos mayoristas con precio por cliente | RUBRA lab',
      metaDescription:
        'Un portal B2B donde cada vinoteca, distribuidor o comercio ve su lista de precios, arma el pedido y lo manda validado contra el stock. Caso de una bodega de Mendoza.',
      h1: 'Tomar pedidos mayoristas con el precio de cada tipo de cliente',
      intro: [
        'Una bodega o un fabricante que vende al por mayor suele tener varias listas: una para distribuidores, otra para vinotecas, otra para clientes especiales. Los pedidos llegan por WhatsApp o por mail, y alguien tiene que recordar qué precio le toca a cada uno.',
        'Así aparecen los errores: un precio de distribuidor a una vinoteca, un pedido de algo que ya no hay, una planilla que se pasa a mano al depósito.',
        'Un portal de pedidos le da a cada cliente su propia entrada, con su lista de precios. El cliente arma el pedido solo y la bodega lo recibe listo para despachar.',
      ],
      incluye: [
        'Acceso con cuenta para cada cliente mayorista.',
        'Listas de precios por tipo de cliente, por ejemplo distribuidor y vinoteca.',
        'Catálogo con fotos, presentaciones y stock disponible.',
        'Validación de stock y precio al confirmar el pedido, del lado del servidor.',
        'Panel para la bodega con los pedidos, su estado y el historial de cada cliente.',
        'Envío integrado con el transportista y número de seguimiento para el cliente.',
        'Alerta de stock mínimo por mail.',
      ],
      dondeLoHicimos:
        'Construimos el portal B2B de Desquiciado Wines, una bodega de Mendoza, con el catálogo real cargado y la integración con el transportista Andesmar activa.',
      costo:
        'Es un portal B2B mayorista: lleva de 4 a 6 semanas y está entre USD 3.500 y 8.000, según las listas, los medios de pago y las integraciones que necesites.',
      faq: [
        {
          pregunta: '¿Cualquiera puede entrar y ver los precios?',
          respuesta: 'No. El alta es cerrada: la bodega habilita a cada cliente, y cada uno ve solo su lista de precios.',
        },
        {
          pregunta: '¿Se puede usar junto con una tienda para el público?',
          respuesta: 'Sí. El portal mayorista y la tienda minorista pueden compartir el catálogo y el stock, con precios distintos para cada canal.',
        },
      ],
    },
    en: {
      metaTitle: 'Wholesale ordering portal with per-customer pricing | RUBRA lab',
      metaDescription:
        'A B2B portal where each wine shop, distributor or retailer sees its own price list, builds the order and submits it checked against stock. Case from a Mendoza winery.',
      h1: 'Take wholesale orders with each customer type’s pricing',
      intro: [
        'A winery or manufacturer that sells wholesale usually has several price lists: one for distributors, another for wine shops, another for special customers. Orders come in by WhatsApp or email, and someone has to remember which price applies to whom.',
        'That’s where mistakes come from: a distributor price given to a wine shop, an order for something that’s out of stock, a spreadsheet copied by hand to the warehouse.',
        'An ordering portal gives every customer their own login with their own price list. The customer builds the order themselves and the winery receives it ready to ship.',
      ],
      incluye: [
        'A login for each wholesale customer.',
        'Price lists by customer type, for example distributor and wine shop.',
        'A catalog with photos, formats and available stock.',
        'Server-side stock and price validation when the order is confirmed.',
        'A dashboard for the winery with orders, their status and each customer’s history.',
        'Shipping integrated with the carrier and a tracking number for the customer.',
        'A minimum-stock alert by email.',
      ],
      dondeLoHicimos:
        'We built the B2B portal for Desquiciado Wines, a winery in Mendoza, with the real catalog loaded and the Andesmar carrier integration running.',
      costo:
        'It’s a wholesale B2B portal: 4 to 6 weeks, between USD 3,500 and 8,000, depending on the price lists, payment methods and integrations you need.',
      faq: [
        {
          pregunta: 'Can anyone sign up and see the prices?',
          respuesta: 'No. Sign-up is closed: the winery enables each customer, and each one only sees their own price list.',
        },
        {
          pregunta: 'Can it run alongside a public store?',
          respuesta: 'Yes. The wholesale portal and the retail store can share catalog and stock, with different prices for each channel.',
        },
      ],
    },
  },
  'catalogo-whatsapp': {
    slug: 'catalogo-online-pedido-por-whatsapp',
    casoSlug: 'marca-cosmetica-natural-mendoza',
    es: {
      metaTitle: 'Catálogo online con pedido por WhatsApp | RUBRA lab',
      metaDescription:
        'Un catálogo con tus productos donde el cliente arma el pedido y se abre WhatsApp con todo escrito. Para marcas chicas que no necesitan una tienda completa.',
      h1: 'Catálogo online con pedido directo por WhatsApp',
      intro: [
        'Una marca chica vende por WhatsApp e Instagram: manda fotos sueltas, repite precios, arma cada pedido conversando. Funciona mientras son pocos, pero cada venta lleva media hora de chat.',
        'Una tienda online completa, con carrito, pagos y envíos, muchas veces es más de lo que hace falta al principio y suma costos fijos.',
        'El punto medio es un catálogo propio: el cliente ve todo ordenado, elige y el pedido llega a tu WhatsApp ya escrito. La venta se cierra conversando, como siempre, pero sin el ida y vuelta del principio.',
      ],
      incluye: [
        'Catálogo con fotos, descripción y precio de cada producto.',
        'Productos que vienen como "Próximamente", visibles pero sin compra.',
        'Pedido armado en el sitio que abre WhatsApp con el detalle ya escrito.',
        'Identidad de marca aplicada: nombre, paleta y tono.',
        'Opción de un panel para que cargues y edites los productos vos.',
        'Sitio rápido en el celular, que es donde llega la gente desde Instagram.',
      ],
      dondeLoHicimos:
        'En el sitio de VRU Ritual, una marca de cosmética natural artesanal de Mendoza. Antes del catálogo construimos la marca: nombre, paleta y tono, sacados del producto real.',
      costo:
        'Entra en el rango de un sitio: lleva de 2 a 3 semanas y está entre USD 1.000 y 2.500. Si más adelante querés cobrar online, se pasa a tienda sin empezar de cero.',
      faq: [
        {
          pregunta: '¿Puedo cobrar online desde el catálogo?',
          respuesta: 'En este formato el cobro se arregla por WhatsApp. Si querés pago online con Mercado Pago, el paso siguiente es una tienda, que reusa el mismo catálogo.',
        },
        {
          pregunta: '¿Quién carga los productos?',
          respuesta: 'Puede ser cualquiera de las dos cosas: los cargamos nosotros, o sumamos un panel simple para que lo hagas vos.',
        },
      ],
    },
    en: {
      metaTitle: 'Online catalog with ordering via WhatsApp | RUBRA lab',
      metaDescription:
        'A catalog of your products where customers build the order and WhatsApp opens with everything written. For small brands that don’t need a full store.',
      h1: 'Online catalog with ordering straight to WhatsApp',
      intro: [
        'A small brand sells over WhatsApp and Instagram: sending loose photos, repeating prices, building each order in conversation. It works while there are few, but every sale takes half an hour of chat.',
        'A full online store with cart, payments and shipping is often more than you need at the start, and it adds fixed costs.',
        'The middle ground is your own catalog: customers see everything organized, choose, and the order reaches your WhatsApp already written. The sale still closes in conversation, but without the initial back and forth.',
      ],
      incluye: [
        'A catalog with photos, description and price for each product.',
        '"Coming soon" products, visible but not orderable.',
        'An order built on the site that opens WhatsApp with the details written.',
        'Brand identity applied: name, palette and voice.',
        'An optional panel so you can add and edit products yourself.',
        'A fast mobile site, since that’s where people arrive from Instagram.',
      ],
      dondeLoHicimos:
        'On the website of VRU Ritual, a handmade natural cosmetics brand from Mendoza. Before the catalog we built the brand: name, palette and voice, drawn from the actual product.',
      costo:
        'It falls in the website range: 2 to 3 weeks, between USD 1,000 and 2,500. If you later want online payments, it becomes a store without starting from scratch.',
      faq: [
        {
          pregunta: 'Can I take payments online from the catalog?',
          respuesta: 'In this format payment is arranged on WhatsApp. If you want online payment with Mercado Pago, the next step is a store, which reuses the same catalog.',
        },
        {
          pregunta: 'Who adds the products?',
          respuesta: 'Either way works: we add them, or we include a simple panel so you can do it yourself.',
        },
      ],
    },
  },
  'disponibilidad-y-sena': {
    slug: 'consulta-disponibilidad-cabanas',
    es: {
      metaTitle: 'Consulta de disponibilidad para cabañas y alojamientos | RUBRA lab',
      metaDescription:
        'Un sitio donde el huésped elige fechas, ve si hay lugar y envía la consulta con las condiciones claras: estadía mínima, seña y cancelación. Caso de cabañas en Mendoza.',
      h1: 'Consultar disponibilidad con las condiciones claras',
      intro: [
        'En un alojamiento chico, cada consulta empieza igual: "¿tienen lugar el fin de semana largo?". Después vienen las preguntas por la estadía mínima, la seña, si se aceptan mascotas, si hay leña. Las mismas respuestas, todas las semanas.',
        'Depender solo de las plataformas de reservas resuelve la disponibilidad, pero cobra comisión por cada noche y deja al huésped del lado de la plataforma, no del tuyo.',
        'Un sitio propio puede hacer lo básico bien: mostrar si hay lugar en esas fechas y dejar las condiciones escritas antes de que el huésped consulte.',
      ],
      incluye: [
        'Consulta de disponibilidad por fechas, con las noches ya ocupadas bloqueadas.',
        'Condiciones a la vista antes de consultar: estadía mínima, seña del 50 %, cancelación, menores y mascotas.',
        'Consulta enviada con fechas, cantidad de personas y datos de contacto.',
        'Fotos y descripción de cada unidad, con lo que incluye.',
        'Dominio propio, para no depender solo de las plataformas.',
      ],
      dondeLoHicimos:
        'En el sitio de unas cabañas autosustentables con vista al dique en Potrerillos, Mendoza, en producción con dominio propio desde septiembre de 2026.',
      costo:
        'Entra en el rango de un sitio: lleva de 2 a 3 semanas y está entre USD 1.000 y 2.500. Sumar el cobro de la seña online con Mercado Pago se presupuesta aparte.',
      faq: [
        {
          pregunta: '¿Se sincroniza con Booking o Airbnb?',
          respuesta: 'Se puede integrar con los calendarios de esas plataformas para no tomar dos reservas para la misma noche. Lo vemos según cuáles uses.',
        },
        {
          pregunta: '¿Se puede cobrar la seña desde el sitio?',
          respuesta: 'Sí, con Mercado Pago. Se presupuesta aparte del sitio.',
        },
      ],
    },
    en: {
      metaTitle: 'Availability inquiries for cabins and small lodgings | RUBRA lab',
      metaDescription:
        'A website where guests pick dates, see if there’s room and send an inquiry with the terms clear: minimum stay, deposit and cancellation. Case from cabins in Mendoza.',
      h1: 'Check availability with the terms spelled out',
      intro: [
        'At a small lodging, every inquiry starts the same way: "do you have room on the long weekend?". Then come the questions about minimum stay, deposit, pets, firewood. The same answers, every week.',
        'Relying only on booking platforms solves availability, but they charge a commission on every night and keep the guest on their side, not yours.',
        'Your own website can do the basics well: show whether there’s room for those dates and spell out the terms before the guest asks.',
      ],
      incluye: [
        'Availability by dates, with booked nights blocked.',
        'Terms visible before inquiring: minimum stay, 50% deposit, cancellation, children and pets.',
        'An inquiry sent with dates, number of guests and contact details.',
        'Photos and a description of each unit, with what’s included.',
        'Your own domain, so you don’t depend only on platforms.',
      ],
      dondeLoHicimos:
        'On the website of a set of off-grid cabins overlooking the reservoir in Potrerillos, Mendoza, live on its own domain since September 2026.',
      costo:
        'It falls in the website range: 2 to 3 weeks, between USD 1,000 and 2,500. Taking the deposit online with Mercado Pago is quoted separately.',
      faq: [
        {
          pregunta: 'Does it sync with Booking or Airbnb?',
          respuesta: 'It can be integrated with those platforms’ calendars so the same night isn’t booked twice. It depends on which ones you use.',
        },
        {
          pregunta: 'Can the deposit be paid on the site?',
          respuesta: 'Yes, with Mercado Pago. It’s quoted separately from the site.',
        },
      ],
    },
  },
  'juez-de-pauta': {
    slug: 'medir-anuncios-meta-por-ventas',
    es: {
      metaTitle: 'Medir los anuncios de Meta por ventas, no por clics | RUBRA lab',
      metaDescription:
        'Un reporte diario que cruza cada anuncio de Facebook e Instagram con las conversaciones reales, las altas y los pagos, y te dice qué pausar y qué escalar.',
      h1: 'Saber qué anuncio trae clientes que pagan, no clics',
      intro: [
        'El administrador de anuncios de Meta mide lo que pasa dentro de Meta: alcance, clics, mensajes iniciados, costo por resultado. Lo que no ve es qué pasó después: si esa persona contestó, si se dio de alta, si pagó.',
        'Por eso es común tener un anuncio que en Meta "anda bien" y no trae ni un cliente, y otro con peores números que trae a los que pagan.',
        'Si las conversaciones y los pagos quedan registrados en tu sistema, se pueden cruzar con cada anuncio todos los días y decidir con datos de venta.',
      ],
      incluye: [
        'Lectura diaria de los anuncios activos y su gasto en Meta.',
        'Cruce de cada anuncio con las conversaciones que trajo, separando las que tuvieron más de un mensaje.',
        'Cruce con las altas y los pagos que salieron de esas conversaciones.',
        'Mail a las 8:00 con lo que conviene pausar, sostener o escalar.',
        'Historial de reportes para ver cómo evolucionó cada anuncio.',
        'Registro de lo aprendido, para que la próxima campaña arranque mejor.',
      ],
      dondeLoHicimos:
        'Lo usamos todos los días desde noviembre de 2026 para la pauta de ClubAr, cruzando los anuncios de Meta con las conversaciones de WhatsApp del CRM y los clubes que pagan.',
      costo:
        'Es la automatización de un proceso: lleva de 1 a 3 semanas y está entre USD 1.000 y 3.000. Necesita que las consultas y las ventas queden registradas en un sistema; si hoy viven en el celular, ese es el primer paso.',
      faq: [
        {
          pregunta: '¿Toca la configuración de mis campañas?',
          respuesta: 'No. Solo lee los datos de Meta y te manda la recomendación. Pausar o escalar lo decidís vos.',
        },
        {
          pregunta: '¿Sirve con poca inversión?',
          respuesta: 'Sí, y ahí es donde más importa: con poco presupuesto, cada peso en un anuncio que no vende es un peso que no fue al que sí vende.',
        },
      ],
    },
    en: {
      metaTitle: 'Measure Meta ads by sales, not clicks | RUBRA lab',
      metaDescription:
        'A daily report that matches each Facebook and Instagram ad with real conversations, sign-ups and payments, and tells you what to pause and what to scale.',
      h1: 'Know which ad brings paying customers, not clicks',
      intro: [
        'Meta’s Ads Manager measures what happens inside Meta: reach, clicks, conversations started, cost per result. What it can’t see is what happened next: whether that person replied, signed up or paid.',
        'That’s why it’s common to have an ad that "performs well" in Meta and brings no customers, and another with worse numbers that brings the ones who pay.',
        'If conversations and payments are recorded in your system, they can be matched to each ad every day so you decide with sales data.',
      ],
      incluye: [
        'A daily read of active ads and their spend in Meta.',
        'Each ad matched to the conversations it brought, separating those with more than one message.',
        'Matched to the sign-ups and payments that came from those conversations.',
        'An 8:00 am email with what to pause, keep or scale.',
        'A report history to see how each ad evolved.',
        'A log of what was learned, so the next campaign starts better.',
      ],
      dondeLoHicimos:
        'We’ve run it every day since November 2026 on ClubAr’s ad spend, matching Meta ads with WhatsApp conversations in the CRM and the clubs that pay.',
      costo:
        'It’s a single-process automation: 1 to 3 weeks, between USD 1,000 and 3,000. It needs inquiries and sales to be recorded in a system; if today they live on a phone, that’s the first step.',
      faq: [
        {
          pregunta: 'Does it change my campaign settings?',
          respuesta: 'No. It only reads data from Meta and sends you the recommendation. Pausing or scaling is your call.',
        },
        {
          pregunta: 'Is it worth it with a small budget?',
          respuesta: 'Yes, and that’s where it matters most: with a small budget, every peso on an ad that doesn’t sell is a peso that didn’t go to the one that does.',
        },
      ],
    },
  },
  'guia-de-envio': {
    slug: 'cotizar-envio-y-generar-guia-automatica',
    casoSlug: 'portal-b2b-bodega',
    es: {
      metaTitle: 'Cotizar el envío y generar la guía automáticamente | RUBRA lab',
      metaDescription:
        'Al confirmar el pedido, el sistema cotiza con el transportista, genera la guía y le manda el seguimiento al cliente. Integración real con Andesmar.',
      h1: 'Cotizar el envío y sacar la guía sin salir del sistema',
      intro: [
        'Por cada pedido, alguien entra a la web del transportista, carga origen, destino, bultos y peso, cotiza, genera la guía, la imprime y copia el número de seguimiento para mandárselo al cliente.',
        'Son diez minutos por pedido, multiplicados por todos los pedidos del día, con el riesgo de equivocarse en una dirección o en un peso.',
        'Si tu sistema ya tiene los datos del pedido y del cliente, puede hablar directo con el transportista y hacer todo eso solo.',
      ],
      incluye: [
        'Cotización del envío con el transportista según destino, bultos y peso.',
        'Control de cobertura: el sistema sabe a qué localidades llega cada servicio.',
        'Generación de la guía al confirmar el pedido.',
        'Número de seguimiento guardado en el pedido y enviado al cliente.',
        'Opción de retiro en depósito para quien no necesita envío.',
        'Interruptor para apagar el despacho automático si hace falta.',
      ],
      dondeLoHicimos:
        'En el portal B2B de Desquiciado Wines, integrado con la API de Andesmar Cargas. El despacho automático está activo: un pedido confirmado genera su guía solo.',
      costo:
        'Si es parte de una tienda o un portal que construimos, se suma como una función más. Sobre un sistema que ya tenés, es la automatización de un proceso: de 1 a 3 semanas, entre USD 1.000 y 3.000, según la API del transportista.',
      faq: [
        {
          pregunta: '¿Funciona con otros transportistas?',
          respuesta: 'Con cualquiera que tenga una API para cotizar y generar guías. Andesmar es el que ya tenemos integrado; con otro, primero revisamos su documentación.',
        },
        {
          pregunta: '¿Qué pasa si el destino no tiene cobertura?',
          respuesta: 'El sistema lo sabe antes de confirmar y ofrece las alternativas, como el retiro en depósito.',
        },
      ],
    },
    en: {
      metaTitle: 'Quote shipping and generate the label automatically | RUBRA lab',
      metaDescription:
        'When the order is confirmed, the system gets a carrier quote, generates the label and sends tracking to the customer. Real integration with Andesmar.',
      h1: 'Quote shipping and generate the label without leaving the system',
      intro: [
        'For every order someone logs into the carrier’s website, enters origin, destination, packages and weight, gets a quote, generates the label, prints it and copies the tracking number to send to the customer.',
        'That’s ten minutes per order, times every order of the day, with the risk of getting an address or weight wrong.',
        'If your system already has the order and customer data, it can talk to the carrier directly and do all of that on its own.',
      ],
      incluye: [
        'Shipping quote from the carrier based on destination, packages and weight.',
        'Coverage check: the system knows which towns each service reaches.',
        'Label generated when the order is confirmed.',
        'Tracking number saved on the order and sent to the customer.',
        'Warehouse pickup option for customers who don’t need shipping.',
        'A switch to turn off automatic dispatch if needed.',
      ],
      dondeLoHicimos:
        'In Desquiciado Wines’ B2B portal, integrated with the Andesmar Cargas API. Automatic dispatch is on: a confirmed order generates its own label.',
      costo:
        'If it’s part of a store or portal we build, it’s just another feature. On top of a system you already have, it’s a single-process automation: 1 to 3 weeks, between USD 1,000 and 3,000, depending on the carrier’s API.',
      faq: [
        {
          pregunta: 'Does it work with other carriers?',
          respuesta: 'With any carrier that has an API for quotes and labels. Andesmar is the one we already integrated; with another, we review its documentation first.',
        },
        {
          pregunta: 'What if the destination isn’t covered?',
          respuesta: 'The system knows before confirming and offers alternatives, like warehouse pickup.',
        },
      ],
    },
  },
  'dejar-el-sistema-viejo': {
    slug: 'migrar-de-excel-o-access-a-un-sistema',
    casoSlug: 'constructora-control-de-caja-por-obra',
    es: {
      metaTitle: 'Migrar de Excel o Access a un sistema sin perder datos | RUBRA lab',
      metaDescription:
        'Cómo pasar de una planilla, una base de Access o un sistema viejo a uno nuevo conservando toda la historia. Exportar, limpiar e importar, con casos reales.',
      h1: 'Dejar el Excel o el sistema viejo sin perder la historia',
      intro: [
        'Muchos negocios siguen con una planilla o un sistema que ya no les sirve por una sola razón: ahí adentro hay años de datos. Clientes, socios, movimientos, saldos. Cambiar de sistema parece empezar de cero.',
        'No tiene por qué. Casi cualquier sistema permite exportar lo que tiene, aunque sea en un formato incómodo. El trabajo está en limpiar esos datos y llevarlos al sistema nuevo con sentido.',
        'Ese trabajo tiene trampas: filas en cero cargadas a propósito, campos usados para otra cosa, nombres escritos de tres formas distintas. Por eso se hace con cuidado y se revisa con el negocio antes de arrancar.',
      ],
      incluye: [
        'Exportación de lo que hay: Excel, Access, otro sistema o una app.',
        'Revisión de los datos con el negocio para entender qué significa cada campo.',
        'Limpieza: duplicados, registros vacíos, formatos inconsistentes.',
        'Importación al sistema nuevo conservando fechas, montos y relaciones.',
        'Separación de lo que no sirve, documentada, en vez de borrarlo sin aviso.',
        'Un período en paralelo, si hace falta, antes de apagar lo viejo.',
      ],
      dondeLoHicimos:
        'En una constructora de Mendoza que venía de una base de Access y otra app: se migró el historial completo, y de 292 filas de retiros se descartaron 173 que estaban cargadas en cero a propósito. Y en ClubAr, con un importador de padrones exportados de los sistemas que usan los clubes.',
      costo:
        'Se presupuesta junto con el sistema nuevo. Como referencia, un sistema de gestión a medida lleva de 4 a 6 semanas y está entre USD 3.000 y 7.000.',
      faq: [
        {
          pregunta: '¿Y si el sistema viejo no exporta nada?',
          respuesta: 'Casi siempre hay una forma: un reporte, una exportación a Excel o la base de datos misma. Lo revisamos antes de presupuestar.',
        },
        {
          pregunta: '¿Podemos seguir usando el viejo mientras tanto?',
          respuesta: 'Sí. Lo habitual es correr los dos en paralelo unas semanas y apagar el viejo cuando el equipo ya trabaja en el nuevo.',
        },
      ],
    },
    en: {
      metaTitle: 'Move from Excel or Access to a real system without losing data | RUBRA lab',
      metaDescription:
        'How to move from a spreadsheet, an Access database or an old system to a new one while keeping your full history. Export, clean and import, with real cases.',
      h1: 'Leave the spreadsheet or old system without losing your history',
      intro: [
        'Many businesses stay on a spreadsheet or a system that no longer works for them for one reason: years of data live in it. Customers, members, transactions, balances. Switching feels like starting from zero.',
        'It doesn’t have to. Almost any system can export what it has, even in an awkward format. The work is cleaning that data and bringing it into the new system in a way that makes sense.',
        'That work has traps: rows deliberately entered as zero, fields used for something else, names written three different ways. That’s why it’s done carefully and reviewed with the business before go-live.',
      ],
      incluye: [
        'Export what exists: Excel, Access, another system or an app.',
        'Review the data with the business to understand what each field means.',
        'Cleanup: duplicates, empty records, inconsistent formats.',
        'Import into the new system keeping dates, amounts and relationships.',
        'What’s useless is set aside and documented, not silently deleted.',
        'A parallel period, if needed, before switching off the old one.',
      ],
      dondeLoHicimos:
        'At a construction company in Mendoza coming from an Access database and a separate app: the full history was migrated, and of 292 withdrawal rows, 173 deliberately entered as zero were set aside. And in ClubAr, with an importer for member lists exported from the systems clubs use.',
      costo:
        'It’s quoted together with the new system. For reference, a custom management system takes 4 to 6 weeks and costs between USD 3,000 and 7,000.',
      faq: [
        {
          pregunta: 'What if the old system doesn’t export anything?',
          respuesta: 'There’s almost always a way: a report, an Excel export or the database itself. We check before quoting.',
        },
        {
          pregunta: 'Can we keep using the old one in the meantime?',
          respuesta: 'Yes. The usual approach is to run both in parallel for a few weeks and switch off the old one once the team works in the new one.',
        },
      ],
    },
  },
  'acceso-con-qr': {
    slug: 'control-de-acceso-club-qr',
    externo: { url: 'https://www.clubar.com.ar/para/cuanto-cuesta', es: 'Ver los planes de ClubAr', en: 'See ClubAr’s plans' },
    es: {
      metaTitle: 'Control de acceso al club con QR y foto del socio | RUBRA lab',
      metaDescription:
        'El socio muestra su QR desde la app, una tablet lo escanea y portería ve la foto y si está al día. Control de acceso para clubes con ClubAr.',
      h1: 'Controlar quién entra al club con QR y foto',
      intro: [
        'En la puerta de un club suele haber una persona, un cuaderno y buena voluntad. No hay forma rápida de saber si quien entra es socio, y mucho menos si está al día con la cuota.',
        'El carnet de plástico se pierde, se presta y no dice nada sobre la deuda. Y frenar a un moroso en la puerta, sin información, es una discusión segura.',
        'Si el socio tiene su carnet en el celular y el padrón está al día, la puerta puede consultar todo en un segundo.',
      ],
      incluye: [
        'Carnet digital con QR en la app de cada socio.',
        'Escaneo con una tablet fija usando la cámara frontal, o con un celular.',
        'Foto del socio en pantalla para confirmar que es quien dice ser.',
        'Estado de la cuota al momento: al día o con deuda.',
        'Rol de Portería que solo ve lo necesario para el control de acceso.',
        'Foto tomada al asociarse o en el primer ingreso, para que todos la tengan.',
      ],
      dondeLoHicimos:
        'Es parte de ClubAr, nuestro sistema para clubes, en producción desde noviembre de 2026, con el rol de Portería y la opción de conectarse a un molinete.',
      costo:
        'Viene dentro de ClubAr, que cuesta desde $28.000 por mes según la cantidad de socios (IVA incluido), con la puesta en marcha sin cargo y 30 días de prueba. Si el club ya tiene molinetes, revisamos si se pueden conectar.',
      faq: [
        {
          pregunta: '¿Hace falta comprar un lector especial?',
          respuesta: 'No. Alcanza con una tablet o un celular con cámara. Para un molinete sí hace falta un lector compatible, y lo revisamos con el club.',
        },
        {
          pregunta: '¿Portería ve los datos personales del socio?',
          respuesta: 'El rol de Portería está pensado para la puerta: ve lo necesario para controlar el acceso, no administra el resto del club.',
        },
      ],
    },
    en: {
      metaTitle: 'Club access control with QR code and member photo | RUBRA lab',
      metaDescription:
        'The member shows their QR code in the app, a tablet scans it and the front desk sees the photo and whether they’re up to date. Access control for clubs with ClubAr.',
      h1: 'Control who gets into the club with a QR code and photo',
      intro: [
        'At a club’s door there’s usually a person, a notebook and goodwill. There’s no quick way to know whether someone is a member, let alone whether their fees are up to date.',
        'Plastic cards get lost, lent out and say nothing about unpaid fees. Stopping someone at the door without information is a guaranteed argument.',
        'If the member carries their card on their phone and the member list is current, the door can check everything in a second.',
      ],
      incluye: [
        'A digital membership card with a QR code in each member’s app.',
        'Scanning with a fixed tablet using the front camera, or with a phone.',
        'The member’s photo on screen to confirm they are who they say.',
        'Fee status in real time: up to date or overdue.',
        'A Front Desk role that only sees what’s needed for access control.',
        'A photo taken at sign-up or first entry, so everyone has one.',
      ],
      dondeLoHicimos:
        'It’s part of ClubAr, our system for clubs, live since November 2026, with the Front Desk role and the option to connect to a turnstile.',
      costo:
        'It comes with ClubAr, which costs from ARS 28,000 per month depending on the number of members (VAT included), with free setup and a 30-day trial. If the club already has turnstiles, we check whether they can be connected.',
      faq: [
        {
          pregunta: 'Do we need to buy a special scanner?',
          respuesta: 'No. A tablet or phone with a camera is enough. A turnstile does need a compatible reader, which we review with the club.',
        },
        {
          pregunta: 'Does the front desk see members’ personal data?',
          respuesta: 'The Front Desk role is built for the door: it sees what access control needs and doesn’t manage the rest of the club.',
        },
      ],
    },
  },
  'alerta-de-stock': {
    slug: 'alerta-de-stock-minimo',
    casoSlug: 'portal-b2b-bodega',
    es: {
      metaTitle: 'Alerta de stock mínimo por mail | RUBRA lab',
      metaDescription:
        'Cuando un pedido deja un producto por debajo del mínimo, te llega un mail. Para reponer antes de que un cliente se encuentre con que no hay.',
      h1: 'Enterarte antes de quedarte sin stock',
      intro: [
        'El stock se suele mirar cuando alguien se acuerda, o cuando un cliente pregunta por algo que ya no hay. Para ese momento la venta está perdida y la reposición llega tarde.',
        'El problema no es contar el stock: el sistema ya lo cuenta con cada pedido. El problema es que nadie mira el número a tiempo.',
        'Con un mínimo definido por producto, el sistema puede avisar solo en el momento en que hace falta reponer.',
      ],
      incluye: [
        'Stock mínimo configurable para cada producto.',
        'Descuento del stock con cada pedido confirmado.',
        'Mail de alerta cuando un producto queda por debajo del mínimo.',
        'Control también en la conciliación, no solo al vender.',
        'Validación de stock al confirmar cada pedido.',
        'Stock de cada producto visible en el panel.',
      ],
      dondeLoHicimos:
        'En el portal B2B de Desquiciado Wines, una bodega de Mendoza, desde noviembre de 2026: la alerta se dispara en los pedidos y en la conciliación de stock.',
      costo:
        'En una tienda o un portal que construimos se suma como una función más. Sobre un sistema que ya tenés, es la automatización de un proceso: de 1 a 3 semanas, entre USD 1.000 y 3.000.',
      faq: [
        {
          pregunta: '¿Puede avisar a más de una persona?',
          respuesta: 'Sí. El mail puede ir a quien compra, a quien maneja el depósito o a los dos.',
        },
        {
          pregunta: '¿Sirve si vendo en varios canales?',
          respuesta: 'Sí, siempre que el stock de todos los canales se descuente en un mismo sistema. Si cada canal lleva su propio stock, primero hay que unificarlo.',
        },
      ],
    },
    en: {
      metaTitle: 'Minimum-stock email alert | RUBRA lab',
      metaDescription:
        'When an order drops a product below its minimum, you get an email. So you can restock before a customer finds out it’s gone.',
      h1: 'Find out before you run out of stock',
      intro: [
        'Stock usually gets checked when someone remembers, or when a customer asks for something that’s gone. By then the sale is lost and restocking is late.',
        'Counting stock isn’t the problem: the system already counts it with every order. The problem is nobody looks at the number in time.',
        'With a minimum set for each product, the system can alert you right when it’s time to restock.',
      ],
      incluye: [
        'A configurable minimum stock for each product.',
        'Stock deducted with every confirmed order.',
        'An email alert when a product drops below its minimum.',
        'Also checked during stock reconciliation, not just at sale time.',
        'Stock checked when each order is confirmed.',
        'Each product’s stock visible on the dashboard.',
      ],
      dondeLoHicimos:
        'In Desquiciado Wines’ B2B portal, a winery in Mendoza, since November 2026: the alert fires on orders and on stock reconciliation.',
      costo:
        'In a store or portal we build, it’s just another feature. On top of a system you already have, it’s a single-process automation: 1 to 3 weeks, between USD 1,000 and 3,000.',
      faq: [
        {
          pregunta: 'Can it alert more than one person?',
          respuesta: 'Yes. The email can go to purchasing, to whoever runs the warehouse, or both.',
        },
        {
          pregunta: 'Does it work if I sell on several channels?',
          respuesta: 'Yes, as long as every channel’s stock is deducted in the same system. If each channel keeps its own stock, that needs to be unified first.',
        },
      ],
    },
  },
  'cargar-contenido-sin-depender': {
    slug: 'web-autoadministrable',
    casoSlug: 'catalogo-b2b-envases',
    es: {
      metaTitle: 'Web autoadministrable: tu equipo carga productos y sucursales | RUBRA lab',
      metaDescription:
        'Un panel para que tu equipo cargue productos, puntos de venta y novedades, los marque como publicados y la web se actualice sola. Sin pedirle cada cambio a la agencia.',
      h1: 'Que tu equipo actualice la web sin depender de nadie',
      intro: [
        'En muchas empresas, la web está "terminada" desde el día que se publicó. Cada producto nuevo, cada cambio de precio o de sucursal es un mail a la agencia y una semana de espera, así que la web se desactualiza.',
        'Con el tiempo, la web dice cosas que ya no son ciertas: productos discontinuados, teléfonos viejos, locales que cerraron. Eso le resta confianza a quien la visita.',
        'Una web autoadministrable separa el diseño del contenido. El diseño lo hacemos nosotros una vez; el contenido lo carga tu equipo cuando hace falta, desde un panel pensado para eso.',
      ],
      incluye: [
        'Panel de contenido con secciones para productos, puntos de venta y novedades.',
        'Carga de fotos, fichas técnicas y folletos en PDF.',
        'Interruptor de "Publicado" para preparar algo sin mostrarlo todavía.',
        'La web se actualiza sola al guardar, sin pasar por nosotros.',
        'Usuarios para cada persona del equipo que carga contenido.',
      ],
      dondeLoHicimos:
        'En el sitio de Blue Sky, fabricante de envases de vidrio de Mendoza, con su catálogo de productos. Y en el de un fabricante de muebles de Mendoza, donde su equipo carga los puntos de venta desde el panel.',
      costo:
        'Es un sitio institucional con panel: lleva de 2 a 3 semanas y está entre USD 1.000 y 2.500. Con catálogos grandes o varias secciones se acerca al tope del rango.',
      faq: [
        {
          pregunta: '¿Hace falta saber de diseño para usar el panel?',
          respuesta: 'No. Se completan campos: nombre, descripción, foto, si está publicado. El diseño ya está resuelto y no se rompe al cargar.',
        },
        {
          pregunta: '¿Y si necesito una sección nueva?',
          respuesta: 'Eso sí es un cambio de diseño, y lo hacemos nosotros. Lo que se carga todos los días queda en manos de tu equipo.',
        },
      ],
    },
    en: {
      metaTitle: 'Self-managed website: your team updates products and locations | RUBRA lab',
      metaDescription:
        'A panel where your team adds products, store locations and news, marks them as published and the website updates itself. No need to ask the agency for every change.',
      h1: 'Let your team update the website on its own',
      intro: [
        'At many companies, the website has been "finished" since the day it launched. Every new product, price or location change is an email to the agency and a week of waiting, so the site falls out of date.',
        'Over time the site says things that are no longer true: discontinued products, old phone numbers, closed stores. That erodes visitors’ trust.',
        'A self-managed site separates design from content. We do the design once; your team adds content when needed, from a panel built for it.',
      ],
      incluye: [
        'A content panel with sections for products, store locations and news.',
        'Uploads for photos, spec sheets and PDF brochures.',
        'A "Published" toggle to prepare something without showing it yet.',
        'The site updates itself on save, without going through us.',
        'Logins for each person on the team who adds content.',
      ],
      dondeLoHicimos:
        'On the website of Blue Sky, a glass packaging manufacturer in Mendoza, with its product catalog. And for a furniture manufacturer in Mendoza, whose team adds its store locations from the panel.',
      costo:
        'It’s a company website with a panel: 2 to 3 weeks, between USD 1,000 and 2,500. Large catalogs or several sections push it toward the top of the range.',
      faq: [
        {
          pregunta: 'Do I need design skills to use the panel?',
          respuesta: 'No. You fill in fields: name, description, photo, whether it’s published. The design is already done and doesn’t break when you add content.',
        },
        {
          pregunta: 'What if I need a new section?',
          respuesta: 'That is a design change, and we do it. What gets updated day to day stays in your team’s hands.',
        },
      ],
    },
  },
}

export const detallePorSlug =(slug: string) => {
  const id = Object.keys(DETALLES).find((k) => DETALLES[k].slug === slug)
  return id ? { id, detalle: DETALLES[id] } : undefined
}
