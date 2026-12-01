import { BlogPost } from '../types'

const Content = () => (
  <article>
    <p>
      En Latinoamérica, WhatsApp es el mostrador de casi cualquier negocio. Ahí llegan las
      consultas de precio, los pedidos, los reclamos y los "¿tienen en talle M?". Este año Meta
      lanzó Business Agent, un agente de inteligencia artificial que vive dentro de WhatsApp
      Business y responde a los clientes en nombre de la empresa. Meta lo presenta casi como
      contratar a un empleado nuevo.
    </p>
    <p>
      Si tenés un negocio que atiende por WhatsApp, la pregunta es obvia: ¿con esto alcanza, o
      hace falta algo más?
    </p>

    <h2>Qué es Business Agent, en simple</h2>
    <p>
      Es un asistente que Meta pone dentro de la cuenta de WhatsApp Business (y también de
      Instagram y Messenger). Aprende de la información que la empresa le da: el catálogo, el sitio
      web, los horarios, las preguntas frecuentes. Con eso responde consultas, recomienda productos
      y acompaña al cliente hasta la compra, a cualquier hora.
    </p>
    <p>
      No hay que programar nada para activarlo y se paga según cuánto se usa. Para un negocio
      chico, que hoy contesta todo a mano y se pierde las consultas que llegan de noche, es un salto
      grande.
    </p>

    <h2>¿Ya se puede usar en Argentina?</h2>
    <p>
      Meta lo lanzó a mitad de 2026 y lo viene habilitando país por país, empezando por México en
      la región. No publica una lista oficial de países, así que la forma más directa de saberlo es
      revisar si la opción aparece en la configuración de tu app de WhatsApp Business. Si todavía no
      está, es cuestión de tiempo.
    </p>

    <h2>Dónde funciona bien</h2>
    <ul>
      <li>
        <strong>Preguntas repetidas.</strong> Horarios, medios de pago, zonas de envío, cómo hacer
        un cambio. Lo que hoy alguien contesta veinte veces por día.
      </li>
      <li>
        <strong>Mostrar el catálogo.</strong> Recomendar productos según lo que pide el cliente y
        mandarle el link correcto.
      </li>
      <li>
        <strong>Fuera de horario.</strong> Que nadie se quede sin respuesta un domingo a la noche,
        que es justo cuando muchos clientes escriben.
      </li>
    </ul>

    <h2>Dónde se queda corto</h2>
    <p>
      Lo que el agente sabe sale de lo que le cargás. Eso está bien para un catálogo estable, pero
      complica a los negocios donde la información cambia todo el tiempo o vive en otro sistema:
    </p>
    <ul>
      <li>
        <strong>Stock y precios.</strong> Si el stock real está en tu sistema de gestión o en una
        planilla, y el agente no lo ve, puede ofrecer algo que no tenés o un precio viejo.
      </li>
      <li>
        <strong>Hacer cosas, no solo contestar.</strong> Cargar el pedido, reservar un turno en la
        agenda, generar un presupuesto o avisarle al depósito son acciones en tus sistemas. Un
        asistente que solo conversa no las resuelve.
      </li>
      <li>
        <strong>Promesas.</strong> Un agente que responde solo puede confirmar un plazo de entrega,
        un descuento o una condición que no existe. En una venta grande, un "sí, te lo mando
        mañana" equivocado cuesta caro. Para eso hacen falta reglas claras sobre qué puede decir y
        en qué momento pasa la conversación a una persona.
      </li>
      <li>
        <strong>Lo que pasa después.</strong> Saber cuántas consultas terminaron en venta, qué
        cliente quedó sin responder o qué productos piden y no tenés requiere que las
        conversaciones queden registradas en algún lado que puedas consultar.
      </li>
    </ul>

    <h2>Entonces, ¿agente de Meta o agente propio?</h2>
    <p>No es una cosa o la otra. Depende de cuánto de tu operación pasa por WhatsApp:</p>
    <ol>
      <li>
        <strong>Si WhatsApp es sobre todo para consultas</strong> y las ventas se cierran en otro
        lado, el agente de Meta probablemente alcance. Conviene probarlo, cargarle bien la
        información y revisar las conversaciones las primeras semanas.
      </li>
      <li>
        <strong>Si por WhatsApp entran pedidos, turnos o presupuestos</strong>, el valor está en
        conectarlo con tus sistemas: que consulte el stock real, cargue el pedido, avise al equipo
        y deje todo registrado. Ahí hace falta una integración a medida.
      </li>
    </ol>
    <p>
      Una buena forma de decidir: contá cuántas veces por día alguien de tu equipo copia algo de un
      chat de WhatsApp a otro lado. Si son muchas, el problema no es solo responder más rápido.
    </p>

    <h2>Cómo lo encaramos en RUBRA</h2>
    <p>
      Antes de hablar de herramientas, miramos qué pasa hoy con cada mensaje que entra: quién lo
      responde, adónde se copia y qué se pierde en el camino. Si el agente de Meta resuelve el
      problema, lo recomendamos y ayudamos a configurarlo bien. Si el negocio necesita que WhatsApp
      se conecte con su stock, su agenda o su sistema de gestión, lo construimos, con reglas claras
      de qué puede decir el agente y cuándo deriva a una persona.
    </p>
    <p>
      Si querés saber cuál de los dos caminos te conviene, escribinos y lo revisamos.
    </p>
  </article>
)

const ContentEn = () => (
  <article>
    <p>
      In Latin America, WhatsApp is the front desk of almost every business. It is where price
      questions, orders, complaints and "do you have it in medium?" arrive. This year Meta launched
      Business Agent, an artificial intelligence agent that lives inside WhatsApp Business and
      answers customers on the company's behalf. Meta presents it almost as hiring a new employee.
    </p>
    <p>
      If your business serves customers over WhatsApp, the question is obvious: is this enough, or
      do you need something more?
    </p>

    <h2>What Business Agent is, simply put</h2>
    <p>
      It is an assistant Meta builds into the WhatsApp Business account (and also Instagram and
      Messenger). It learns from the information the company provides: the catalog, the website,
      business hours, frequently asked questions. With that it answers questions, recommends
      products and walks the customer through to the purchase, at any hour.
    </p>
    <p>
      There is nothing to code to turn it on, and you pay based on usage. For a small business that
      answers everything by hand today and misses the messages that come in at night, it is a big
      leap.
    </p>

    <h2>Can it be used in Argentina yet?</h2>
    <p>
      Meta launched it in mid-2026 and has been enabling it country by country, starting with
      Mexico in the region. It does not publish an official list of countries, so the most direct
      way to know is to check whether the option shows up in your WhatsApp Business app settings.
      If it isn't there yet, it is a matter of time.
    </p>

    <h2>Where it works well</h2>
    <ul>
      <li>
        <strong>Repeated questions.</strong> Business hours, payment methods, delivery areas, how
        to make an exchange. What someone answers twenty times a day today.
      </li>
      <li>
        <strong>Showing the catalog.</strong> Recommending products based on what the customer
        asks for and sending the right link.
      </li>
      <li>
        <strong>After hours.</strong> Making sure nobody goes unanswered on a Sunday night, which
        is exactly when many customers write.
      </li>
    </ul>

    <h2>Where it falls short</h2>
    <p>
      What the agent knows comes from what you load into it. That is fine for a stable catalog,
      but it gets complicated for businesses where information changes constantly or lives in
      another system:
    </p>
    <ul>
      <li>
        <strong>Stock and prices.</strong> If real stock lives in your management system or a
        spreadsheet, and the agent can't see it, it may offer something you don't have or an
        outdated price.
      </li>
      <li>
        <strong>Doing things, not just answering.</strong> Entering the order, booking an
        appointment, generating a quote or notifying the warehouse are actions in your systems. An
        assistant that only talks doesn't solve them.
      </li>
      <li>
        <strong>Promises.</strong> An agent answering on its own can confirm a delivery date, a
        discount or a condition that doesn't exist. In a large sale, a wrong "sure, I'll ship it
        tomorrow" is expensive. That calls for clear rules about what it can say and when the
        conversation is handed to a person.
      </li>
      <li>
        <strong>What happens next.</strong> Knowing how many conversations turned into sales, which
        customer was left unanswered or which products people ask for that you don't carry requires
        conversations to be recorded somewhere you can look them up.
      </li>
    </ul>

    <h2>So, Meta's agent or your own?</h2>
    <p>It is not one or the other. It depends on how much of your operation runs through WhatsApp:</p>
    <ol>
      <li>
        <strong>If WhatsApp is mostly for questions</strong> and sales close somewhere else, Meta's
        agent will probably be enough. It is worth trying, loading the information properly and
        reviewing the conversations for the first few weeks.
      </li>
      <li>
        <strong>If orders, appointments or quotes come in through WhatsApp</strong>, the value is in
        connecting it to your systems: checking real stock, entering the order, alerting the team
        and keeping a record of everything. That takes a custom integration.
      </li>
    </ol>
    <p>
      A good way to decide: count how many times a day someone on your team copies something from
      a WhatsApp chat into somewhere else. If it's a lot, the problem isn't just answering faster.
    </p>

    <h2>How we approach it at RUBRA</h2>
    <p>
      Before talking about tools, we look at what happens today with every message that comes in:
      who answers it, where it gets copied and what gets lost along the way. If Meta's agent solves
      the problem, we recommend it and help set it up properly. If the business needs WhatsApp to
      connect with its stock, its calendar or its management system, we build it, with clear rules
      about what the agent can say and when it hands off to a person.
    </p>
    <p>
      If you want to know which of the two paths suits you, write to us and we'll review it.
    </p>
  </article>
)

export const post: BlogPost = {
  slug: 'agente-de-ia-de-meta-en-whatsapp',
  title: 'El agente de IA de Meta en WhatsApp: ¿alcanza para tu negocio?',
  title_en: 'Meta\'s AI agent on WhatsApp: is it enough for your business?',
  description: 'Meta lanzó Business Agent, un agente de IA que atiende clientes dentro de WhatsApp Business. Qué hace bien, dónde se queda corto y cuándo conviene conectar WhatsApp con tus propios sistemas.',
  description_en: 'Meta launched Business Agent, an AI agent that serves customers inside WhatsApp Business. What it does well, where it falls short and when it pays to connect WhatsApp to your own systems.',
  date: '2026-12-01',
  category: 'Automatización',
  category_en: 'Automation',
  readTime: 5,
  content: Content,
  content_en: ContentEn,
}
