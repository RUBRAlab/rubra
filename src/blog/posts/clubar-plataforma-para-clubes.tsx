import { BlogPost } from '../types'

const Content = () => (
  <article>
    <p>
      <a href="https://www.clubar.com.ar">ClubAr</a> es un producto propio: una plataforma
      para que un club de barrio lleve su padrón, cobre las cuotas y ordene la caja sin
      planillas.
    </p>
    <p>
      No nació como producto. Nació de un encargo: el{' '}
      <a href="/casos/club-deportivo-cuotas">sistema de socios y cuotas que hicimos para un
      club de 86 años</a>. Cuando lo terminamos, otros clubes nos contaron el mismo problema
      con otras palabras.
    </p>

    <h2>El problema se repetía</h2>
    <p>
      Una comisión directiva es gente que trabaja de otra cosa y le dedica al club las
      noches. El padrón vive en una planilla, las cuotas se cobran en mano o por
      transferencia, y saber quién debe es cruzar comprobantes un domingo.
    </p>
    <p>
      Hacerle un sistema a medida a cada club no cerraba para nadie. Convertirlo en una
      plataforma, sí: el club se da de alta solo, lo prueba 30 días y paga un abono mensual
      según la cantidad de socios.
    </p>

    <h2>Qué hace</h2>
    <ul>
      <li>
        <strong>Padrón</strong>: se importa desde la planilla que el club ya tiene, con
        grupos familiares, becas y socios vitalicios.
      </li>
      <li>
        <strong>Cuotas que se generan solas</strong> cada mes, la social y la de cada
        actividad, con recargo por mora si el club lo quiere.
      </li>
      <li>
        <strong>Cobro por débito automático</strong> de Mercado Pago, pago online o en
        mostrador. Cada cobro se imputa solo y emite su recibo.
      </li>
      <li>
        <strong>Caja</strong> con todo lo que entra y sale, y quién cobró cada cosa.
      </li>
      <li>
        <strong>Tienda, reservas de canchas, torneos y rifas</strong>, que entran a la misma
        caja.
      </li>
      <li>
        <strong>App para el socio</strong> con su credencial, sus cuotas y sus recibos, y
        control de acceso con QR en la portería.
      </li>
    </ul>

    <h2>Lo que muestran los primeros clubes</h2>
    <p>
      Un club de Tucumán con 216 socios ya cobraba por débito, pero conciliaba a mano. En
      cuatro semanas emitió 81 recibos, 47 de ellos por débito, sin que nadie cruzara nada.
    </p>
    <p>
      Un club de Mendoza importó solo, sin ayuda nuestra, un padrón de 1.412 socios sin un
      solo rechazo.
    </p>
    <p>
      Esos casos están contados en detalle en{' '}
      <a href="https://www.clubar.com.ar/casos">clubar.com.ar/casos</a>.
    </p>

    <h2>Cómo se trabaja un producto</h2>
    <p>
      Los pedidos de un club se convierten en opciones para todos. El descuento por familia
      solo con débito lo pidió uno; hoy lo prende cualquiera desde la configuración. Lo
      mismo con el filtro de quién cobró en la caja, o la cuota social de menores por edad.
    </p>
    <p>
      Cada club tiene sus datos separados de los demás. Y cada tanto auditamos todo lo
      subido, de punta a punta, antes de seguir sumando.
    </p>

    <h2>Dónde está hoy</h2>
    <p>
      En producción en <a href="https://www.clubar.com.ar">clubar.com.ar</a>, con clubes de
      Neuquén, Tucumán, Buenos Aires, Mendoza, Santa Cruz y Córdoba usándolo y los primeros
      pagando su abono por débito automático.
    </p>
    <p>
      Lo contamos acá porque es la misma forma de trabajar que aplicamos a un cliente: un
      problema concreto, una primera versión rápida y mejoras con el uso real. ¿Tenés un
      problema que se repite en todo tu rubro?{' '}
      <a href="mailto:hola@rubra.ar">Escribinos</a>.
    </p>
  </article>
)

const ContentEn = () => (
  <article>
    <p>
      <a href="https://www.clubar.com.ar">ClubAr</a> is our own product: a platform that
      lets a neighborhood sports club in Argentina manage its members, collect fees and
      keep its books without spreadsheets.
    </p>
    <p>
      It didn't start as a product. It started as a client project: the{' '}
      <a href="/en/cases/club-deportivo-cuotas">membership and fees system we built for an
      86-year-old club</a>. Once it was done, other clubs described the same problem in
      different words.
    </p>

    <h2>The problem kept repeating</h2>
    <p>
      A club board is made of people with day jobs who give the club their evenings. The
      member list lives in a spreadsheet, fees are collected in cash or by bank transfer,
      and finding out who owes means cross-checking receipts on a Sunday.
    </p>
    <p>
      Building a custom system for each club didn't add up for anyone. Turning it into a
      platform did: a club signs up on its own, tries it for 30 days and pays a monthly
      subscription based on its number of members.
    </p>

    <h2>What it does</h2>
    <ul>
      <li>
        <strong>Member list</strong>: imported from the spreadsheet the club already has,
        with family groups, scholarships and lifetime members.
      </li>
      <li>
        <strong>Fees generated automatically</strong> every month, both the membership fee
        and each activity's, with late charges if the club wants them.
      </li>
      <li>
        <strong>Collection by automatic debit</strong> through Mercado Pago, online payment
        or at the front desk. Every payment is matched on its own and issues a receipt.
      </li>
      <li>
        <strong>Cash book</strong> with everything coming in and going out, and who
        collected each item.
      </li>
      <li>
        <strong>Shop, court bookings, tournaments and raffles</strong>, all feeding the
        same cash book.
      </li>
      <li>
        <strong>Member app</strong> with their card, fees and receipts, plus QR access
        control at the gate.
      </li>
    </ul>

    <h2>What the first clubs show</h2>
    <p>
      A club in Tucumán with 216 members already collected by debit but reconciled by
      hand. In four weeks it issued 81 receipts, 47 of them by debit, with nobody
      cross-checking anything.
    </p>
    <p>
      A club in Mendoza imported a list of 1,412 members on its own, without our help and
      without a single rejected row.
    </p>
    <p>
      Those stories are told in detail (in Spanish) at{' '}
      <a href="https://www.clubar.com.ar/casos">clubar.com.ar/casos</a>.
    </p>

    <h2>How a product gets built</h2>
    <p>
      One club's request becomes an option for all of them. A family discount that applies
      only with automatic debit was asked for by one club; today anyone can turn it on in
      settings. Same with the "collected by" filter in the cash book, or a junior
      membership fee by age.
    </p>
    <p>
      Each club's data is kept separate from the rest. And every so often we audit
      everything shipped, end to end, before adding more.
    </p>

    <h2>Where it stands today</h2>
    <p>
      Live at <a href="https://www.clubar.com.ar">clubar.com.ar</a>, used by clubs in six
      Argentine provinces, with the first ones paying their subscription by automatic
      debit.
    </p>
    <p>
      We tell it here because it's the same way we work for a client: a concrete problem,
      a fast first version, and improvements driven by real use. Do you see a problem that
      repeats across your whole industry?{' '}
      <a href="mailto:hola@rubra.ar">Get in touch</a>.
    </p>
  </article>
)

export const post: BlogPost = {
  slug: 'clubar-plataforma-para-clubes',
  title: 'Del sistema de un club a una plataforma que usan clubes de seis provincias',
  title_en: 'From one club\'s system to a platform used by clubs in six provinces',
  description:
    'ClubAr es un producto propio de RUBRA: padrón, cuotas por débito automático, caja y app del socio para clubes de barrio. Nació de un proyecto para un club y hoy lo usan clubes de seis provincias.',
  description_en:
    'ClubAr is RUBRA\'s own product: member list, fees by automatic debit, cash book and member app for neighborhood clubs. It grew out of a single client project and is now used by clubs in six provinces.',
  date: '2026-12-04',
  category: 'Casos',
  category_en: 'Case study',
  readTime: 4,
  content: Content,
  content_en: ContentEn,
}
