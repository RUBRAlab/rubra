import { BlogPost } from '../types'

const Content = () => (
  <article>
    <p>
      Cuando empezamos a publicitar <a href="/casos/clubar-plataforma-para-clubes">ClubAr</a>,
      los interesados llegaron por WhatsApp. A las once de la noche, un domingo, en medio
      de una reunión. Una comisión de club escribe cuando puede, y si nadie contesta en el
      momento, al otro día ya está en otra cosa.
    </p>
    <p>
      No se resolvía contratando gente para un turno noche. Lo resolvimos con Tomi: un
      asistente de WhatsApp que atiende a toda hora y trabaja dentro de nuestro propio
      sistema de gestión.
    </p>

    <h2>Qué hace</h2>
    <ul>
      <li>
        <strong>Contesta consultas comerciales</strong>: qué hace el producto, cuánto sale
        según el tamaño del club, cómo se prueba. Sabe desde qué aviso llegó cada persona
        y arranca por ahí.
      </li>
      <li>
        <strong>Da soporte</strong>: explica paso a paso cómo se hace cada cosa en el
        panel, con el manual del producto como fuente.
      </li>
      <li>
        <strong>Ve cómo tiene configurado el sistema cada club</strong>, sin acceder a
        datos de socios. Si alguien pregunta por qué no se aplica un recargo, mira si está
        cargado antes de contestar.
      </li>
      <li>
        <strong>Hace el seguimiento</strong>: le da la bienvenida al club que se da de
        alta y vuelve a escribirle al que quedó trabado en un paso.
      </li>
      <li>
        <strong>Coordina reuniones</strong> pasando la agenda, en vez de prometer un
        llamado.
      </li>
    </ul>

    <h2>Lo que no hace</h2>
    <p>
      No inventa. Si la respuesta no está en el manual, no la improvisa: la conversación
      pasa a revisión y la contesta una persona.
    </p>
    <p>
      No promete fechas ni funciones que no existen. No contesta cuando no hace falta: si
      alguien avisa "mañana te llamo", se queda callado. Y si le preguntan quién responde,
      dice que es un asistente virtual.
    </p>
    <p>
      Cada decisión queda registrada: qué leyó, qué contestó y por qué derivó. Eso permite
      revisar las charlas y corregirlo.
    </p>

    <h2>Lo que aprendimos usándolo</h2>
    <p>
      En un mes, Tomi derivó 35 consultas de soporte. Casi todas eran sobre cobros, y casi
      todas por el mismo motivo: el manual no cubría el tema. El asistente no estaba
      fallando. Faltaba material.
    </p>
    <p>
      Reescribimos el manual a partir de esas charlas reales. Desde entonces, cada función
      nueva del producto llega con su parte del manual, y Tomi la sabe el mismo día.
    </p>
    <p>
      También descubrimos un hueco fuera de WhatsApp: una persona preguntó el precio en un
      comentario de un aviso de Facebook y estuvo tres semanas sin respuesta, porque nadie
      miraba esa bandeja. Hoy los comentarios y los mensajes de Facebook entran al mismo
      lugar, con un borrador de respuesta listo para aprobar.
    </p>

    <h2>Por qué lo contamos acá</h2>
    <p>
      Porque es lo mismo que construimos para un cliente, usado todos los días en nuestro
      propio negocio. Un asistente sirve si conoce tu producto de verdad, si sabe cuándo
      callarse y si deja rastro de lo que hizo.
    </p>
    <p>
      Cómo se arma uno, paso a paso, está en{' '}
      <a href="/casos-de-uso/agente-ia-whatsapp-para-negocios">agente de WhatsApp para
      negocios</a>. ¿Tu WhatsApp recibe más consultas de las que llegás a contestar?{' '}
      <a href="mailto:hola@rubra.ar">Escribinos</a>.
    </p>
  </article>
)

const ContentEn = () => (
  <article>
    <p>
      When we started advertising{' '}
      <a href="/en/cases/clubar-plataforma-para-clubes">ClubAr</a>, leads arrived on
      WhatsApp. At eleven at night, on a Sunday, in the middle of a meeting. A club board
      writes when it can, and if nobody answers right then, the next day they've moved on.
    </p>
    <p>
      Hiring people for a night shift wasn't the answer. We solved it with Tomi: a
      WhatsApp assistant that answers around the clock and works inside our own management
      system.
    </p>

    <h2>What it does</h2>
    <ul>
      <li>
        <strong>Answers sales questions</strong>: what the product does, what it costs for
        a club of that size, how to try it. It knows which ad each person came from and
        starts there.
      </li>
      <li>
        <strong>Provides support</strong>: explains step by step how to do each thing in
        the admin panel, using the product manual as its source.
      </li>
      <li>
        <strong>Sees how each club has the system configured</strong>, with no access to
        member data. If someone asks why a late fee isn't being applied, it checks whether
        one is set up before answering.
      </li>
      <li>
        <strong>Follows up</strong>: welcomes a club that just signed up and writes again
        to one that got stuck on a step.
      </li>
      <li>
        <strong>Schedules meetings</strong> by sharing the calendar instead of promising a
        call.
      </li>
    </ul>

    <h2>What it doesn't do</h2>
    <p>
      It doesn't make things up. If the answer isn't in the manual, it doesn't improvise:
      the conversation goes to review and a person replies.
    </p>
    <p>
      It doesn't promise dates or features that don't exist. It doesn't reply when there's
      no need: if someone says "I'll call you tomorrow", it stays quiet. And if asked who
      is answering, it says it's a virtual assistant.
    </p>
    <p>
      Every decision is logged: what it read, what it answered and why it escalated. That
      makes it possible to review conversations and correct it.
    </p>

    <h2>What we learned from using it</h2>
    <p>
      In one month, Tomi escalated 35 support questions. Almost all were about payments,
      and almost all for the same reason: the manual didn't cover the topic. The assistant
      wasn't failing. The material was missing.
    </p>
    <p>
      We rewrote the manual from those real conversations. Since then, every new product
      feature ships with its section of the manual, and Tomi knows it the same day.
    </p>
    <p>
      We also found a gap outside WhatsApp: someone asked for the price in a comment on a
      Facebook ad and went three weeks without a reply, because nobody checked that inbox.
      Today Facebook comments and messages land in the same place, with a draft reply
      ready to approve.
    </p>

    <h2>Why we tell it here</h2>
    <p>
      Because it's the same thing we build for a client, used every day in our own
      business. An assistant is useful if it truly knows your product, knows when to stay
      quiet, and leaves a trail of what it did.
    </p>
    <p>
      How one gets built, step by step, is in{' '}
      <a href="/en/use-cases/agente-ia-whatsapp-para-negocios">WhatsApp agent for
      businesses</a>. Does your WhatsApp get more questions than you can answer?{' '}
      <a href="mailto:hola@rubra.ar">Get in touch</a>.
    </p>
  </article>
)

export const post: BlogPost = {
  slug: 'tomi-asistente-de-whatsapp',
  title: 'Un asistente de WhatsApp que atiende a toda hora y sabe cuándo pasarle la charla a una persona',
  title_en: 'A WhatsApp assistant that answers around the clock and knows when to hand off to a person',
  description:
    'Tomi es el asistente de WhatsApp que usamos en RUBRA para atender las consultas y el soporte de ClubAr: contesta con el manual del producto, deriva lo que no sabe y deja registro de cada decisión.',
  description_en:
    'Tomi is the WhatsApp assistant RUBRA uses to handle sales questions and support for ClubAr: it answers from the product manual, escalates what it doesn\'t know and logs every decision.',
  date: '2026-12-04',
  category: 'Casos',
  category_en: 'Case study',
  readTime: 4,
  content: Content,
  content_en: ContentEn,
}
