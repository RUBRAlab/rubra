import { BlogPost } from '../types'

const Content = () => (
  <article>
    <p>
      Cada vez que el cielo se pone raro en Mendoza, miles de personas escriben lo mismo en
      Google: "hay zonda hoy". La respuesta estaba repartida entre el pronóstico, las redes
      y el comunicado de la Dirección General de Escuelas, si salía.
    </p>
    <p>
      <a href="https://www.hayzonda.ar">¿Hay Zonda?</a> es un producto propio que contesta
      esa pregunta en una pantalla. Es gratis y no pide cuenta.
    </p>

    <h2>Qué hace</h2>
    <ul>
      <li>
        <strong>Dice en vivo si hay Zonda</strong> en tu ciudad, con el pronóstico de las
        próximas horas.
      </li>
      <li>
        <strong>Muestra si se suspendieron las clases</strong>: lee el comunicado oficial
        de la DGE apenas se publica.
      </li>
      <li>
        <strong>Avisa al celular</strong>: te suscribís a tu ciudad sin registrarte y te
        llega la alerta cuando el pronóstico lo anticipa o cuando sale la suspensión.
      </li>
      <li>
        <strong>Widget gratuito para medios</strong>: un diario lo pega en su portada y sus
        lectores ven el estado sin salir del sitio.
      </li>
      <li>
        <strong>Guías cortas</strong>: qué es el Zonda, cómo prepararse y cómo funciona la
        suspensión de clases.
      </li>
    </ul>

    <h2>Los números</h2>
    <p>
      En octubre, el widget embebido en un medio de La Rioja lo vieron 70.677 visitantes.
      Fue un solo medio, que lo sumó por su cuenta.
    </p>
    <p>
      En Google, los clics pasaron de 217 a 485 comparando los últimos 28 días medidos con
      los 28 anteriores, y las impresiones de 4.540 a 19.100. Para "hay zonda hoy" el sitio
      aparece, en promedio, entre los dos primeros resultados.
    </p>
    <p>
      Lo que no mejoró también lo medimos: en las búsquedas más genéricas, como "zonda en
      mendoza hoy", todavía aparecemos séptimos y casi nadie hace clic. Es lo que estamos
      trabajando ahora.
    </p>

    <h2>Lo que aprendimos cuando falló</h2>
    <p>
      La lectura del comunicado oficial estuvo caída casi dos meses sin que nadie lo
      notara. Nos enteramos el día que se suspendieron las clases y la app decía que no
      había novedades.
    </p>
    <p>
      Desde entonces el sistema se vigila solo. Si una fuente falla dos veces seguidas,
      llega un mail con el motivo exacto. El último corte fue de la página oficial, a la
      madrugada: el aviso llegó y se recuperó sin intervención.
    </p>
    <p>
      Un sistema que nadie mira tiene que avisar cuando deja de funcionar. Hoy es parte de
      todo lo que entregamos.
    </p>

    <h2>Por qué lo contamos acá</h2>
    <p>
      Porque un producto propio es donde probamos las cosas antes de ofrecerlas: aparecer
      en Google por la pregunta exacta que hace la gente, avisos al celular sin app ni
      registro, y monitoreo que avisa solo.
    </p>
    <p>
      ¿Tu negocio tiene una pregunta que tus clientes googlean todos los días?{' '}
      <a href="mailto:hola@rubra.ar">Escribinos</a>.
    </p>
  </article>
)

const ContentEn = () => (
  <article>
    <p>
      Every time the sky turns strange in Mendoza, Argentina, thousands of people type the
      same thing into Google: "is there Zonda today". The Zonda is a hot, dry wind that
      comes down from the Andes; when it blows hard, schools close. The answer was
      scattered across the forecast, social media and the official school authority's
      announcement, if there was one.
    </p>
    <p>
      <a href="https://www.hayzonda.ar">¿Hay Zonda?</a> is our own product, and it answers
      that question on a single screen. It's free and needs no account.
    </p>

    <h2>What it does</h2>
    <ul>
      <li>
        <strong>Says live whether the Zonda is blowing</strong> in your city, with the
        forecast for the next hours.
      </li>
      <li>
        <strong>Shows whether classes were suspended</strong>: it reads the official
        announcement as soon as it's published.
      </li>
      <li>
        <strong>Sends alerts to your phone</strong>: subscribe to your city without
        signing up and get notified when the forecast anticipates it or when the
        suspension is announced.
      </li>
      <li>
        <strong>Free widget for news sites</strong>: a newspaper embeds it on its homepage
        and readers see the status without leaving.
      </li>
      <li>
        <strong>Short guides</strong>: what the Zonda is, how to prepare and how school
        suspensions work.
      </li>
    </ul>

    <h2>The numbers</h2>
    <p>
      In October, the widget embedded in a news site from La Rioja was seen by 70,677
      visitors. That was a single outlet, which added it on its own.
    </p>
    <p>
      On Google, clicks went from 217 to 485 comparing the last 28 measured days with the
      previous 28, and impressions from 4,540 to 19,100. For the exact query "hay zonda
      hoy", the site shows up, on average, within the top two results.
    </p>
    <p>
      We also measured what didn't improve: for broader searches we still rank around
      seventh and almost nobody clicks. That's what we're working on now.
    </p>

    <h2>What we learned when it failed</h2>
    <p>
      The reader for the official announcement was down for almost two months without anyone
      noticing. We found out the day classes were suspended and the app said there was no
      news.
    </p>
    <p>
      Since then the system watches itself. If a source fails twice in a row, an email
      arrives with the exact reason. The last outage was on the official site, in the
      middle of the night: the alert came in and it recovered with no intervention.
    </p>
    <p>
      A system nobody looks at has to speak up when it stops working. Today that's part of
      everything we deliver.
    </p>

    <h2>Why we tell it here</h2>
    <p>
      Because our own products are where we try things before offering them: showing up on
      Google for the exact question people ask, phone alerts with no app and no sign-up,
      and monitoring that reports on its own.
    </p>
    <p>
      Does your business have a question your customers google every day?{' '}
      <a href="mailto:hola@rubra.ar">Get in touch</a>.
    </p>
  </article>
)

export const post: BlogPost = {
  slug: 'hay-zonda-app-viento-zonda',
  title: 'La pregunta que Mendoza googlea cada vez que sopla, respondida en una pantalla',
  title_en: 'The question Mendoza googles every time the wind blows, answered on one screen',
  description:
    '¿Hay Zonda? es un producto propio de RUBRA: dice en vivo si hay viento Zonda, avisa al celular y muestra si se suspendieron las clases. Su widget para medios tuvo 70.677 visitantes en un mes.',
  description_en:
    '¿Hay Zonda? is RUBRA\'s own product: it says live whether the Zonda wind is blowing, sends phone alerts and shows whether classes were suspended. Its widget for news sites reached 70,677 visitors in one month.',
  date: '2026-12-04',
  category: 'Casos',
  category_en: 'Case study',
  readTime: 4,
  content: Content,
  content_en: ContentEn,
}
