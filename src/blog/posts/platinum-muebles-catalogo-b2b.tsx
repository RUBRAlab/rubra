import { BlogPost } from '../types'

const Content = () => (
  <article>
    <p>
      <a href="https://www.cuyoplacas.com.ar">Platinum Muebles</a> fabrica muebles listos
      para armar en Mendoza: dormitorio, living, cocina y oficina. Es una marca del grupo
      Fiplasto y llega a todo el país a través de una red de distribuidores y comercios.
      No vende al público: vende a quien vende.
    </p>
    <p>
      Su sitio tenía muchos años encima. El catálogo no se podía actualizar sin un técnico,
      los productos nuevos no aparecían y la segunda marca del grupo, PractiMöbel, no
      estaba. Y sobre el mismo dominio funcionaba el sistema donde los distribuidores
      entran a descargar sus facturas, que no se podía tocar.
    </p>

    <h2>El desafío: cambiar todo sin que nadie lo note</h2>
    <p>
      Un fabricante que vende por mayor no puede darse el lujo de que un distribuidor
      entre un lunes y no encuentre sus facturas. El sitio nuevo tenía que reemplazar al
      viejo en la misma dirección, con los mismos links que ya circulaban por mail y por
      QR, y el sistema de distribuidores tenía que seguir funcionando igual.
    </p>
    <p>
      Antes de escribir una línea de código armamos el esquema junto al responsable de
      sistemas del cliente: qué se movía, qué se quedaba y qué pasaba con cada link viejo.
      Se cambiaron dos registros y nada más. El correo, el sistema de distribuidores y
      todo lo demás siguió donde estaba.
    </p>

    <h2>Qué construimos</h2>
    <ul>
      <li>
        <strong>El catálogo completo de las dos marcas</strong>: 133 productos, cada uno
        con sus colores y una galería que cambia al elegir el color. Medidas, peso, bultos,
        material y folleto de armado descargable.
      </li>
      <li>
        <strong>Navegación por ambiente y categoría</strong>, con buscador y filtros por
        color, puertas y marca. El menú se arma solo: si una categoría no tiene productos
        publicados, no aparece.
      </li>
      <li>
        <strong>Puntos de venta en todo el país</strong>, con buscador por provincia y
        localidad, para que el cliente final sepa dónde comprar.
      </li>
      <li>
        <strong>"Quiero ser cliente" y consultas por producto</strong>: cada comercio
        interesado en distribuir deja sus datos, que quedan registrados y llegan por mail
        al instante, con el producto y la página de donde vino.
      </li>
      <li>
        <strong>Landings para la pauta en redes</strong>, cada una con un producto estrella
        y el clic a su publicación de Mercado Libre medido en las estadísticas.
      </li>
      <li>
        <strong>Un gestor de contenido propio</strong> para que el equipo de marketing
        cargue productos, fotos, catálogos y puntos de venta sin depender de nosotros.
      </li>
    </ul>

    <h2>Cómo se trabajó</h2>
    <p>
      La primera versión estuvo online con el catálogo real dos semanas después de la
      confirmación. A partir de ahí, el sitio se fue completando sobre lo que el cliente
      veía: las planillas de productos del equipo de marketing se cargaron de forma
      automática, igual que las fotos por código y color desde sus carpetas compartidas.
    </p>
    <p>
      Cada pedido de ajuste se resolvió sobre el sitio publicado, no sobre maquetas. El
      precio se mantuvo cerrado de principio a fin, incluida la coordinación con su
      equipo de sistemas para el cambio de dominio.
    </p>

    <h2>El resultado</h2>
    <p>
      Desde diciembre de 2026 el sitio está en producción en{' '}
      <a href="https://www.cuyoplacas.com.ar">cuyoplacas.com.ar</a>, y los otros dominios
      de la marca redirigen ahí. El sistema de distribuidores sigue en su servidor, con
      los links de siempre, y las consultas de comercios nuevos quedan registradas desde
      el primer día.
    </p>
    <p>
      ¿Tu empresa vende por mayor y tu catálogo no está a la altura?{' '}
      <a href="mailto:hola@rubra.ar">Escribinos</a>.
    </p>
  </article>
)

const ContentEn = () => (
  <article>
    <p>
      <a href="https://www.cuyoplacas.com.ar">Platinum Muebles</a> manufactures
      ready-to-assemble furniture in Mendoza, Argentina: bedroom, living room, kitchen,
      and office. It's a brand of the Fiplasto group and reaches the whole country through
      a network of distributors and retailers. It doesn't sell to the public: it sells to
      those who do.
    </p>
    <p>
      Its website was many years old. The catalog couldn't be updated without a technician,
      new products didn't show up, and the group's second brand, PractiMöbel, wasn't there.
      And on the same domain ran the system where distributors log in to download their
      invoices, which couldn't be touched.
    </p>

    <h2>The challenge: change everything without anyone noticing</h2>
    <p>
      A wholesale manufacturer can't afford a distributor logging in on a Monday and not
      finding their invoices. The new site had to replace the old one at the same address,
      with the same links already circulating by email and QR code, and the distributor
      system had to keep working exactly as before.
    </p>
    <p>
      Before writing a line of code, we mapped the plan with the client's IT lead: what
      moved, what stayed, and what happened to every old link. Two DNS records changed and
      nothing else. Email, the distributor system, and everything else stayed where it was.
    </p>

    <h2>What we built</h2>
    <ul>
      <li>
        <strong>The full catalog for both brands</strong>: 133 products, each with its
        colors and a gallery that switches when you pick a color. Dimensions, weight,
        packages, material, and a downloadable assembly guide.
      </li>
      <li>
        <strong>Browsing by room and category</strong>, with search and filters by color,
        doors, and brand. The menu builds itself: if a category has no published products,
        it doesn't show up.
      </li>
      <li>
        <strong>Points of sale across the country</strong>, searchable by province and
        city, so end customers know where to buy.
      </li>
      <li>
        <strong>"Become a customer" and product inquiries</strong>: every retailer
        interested in distributing leaves their details, which are stored and sent by email
        instantly, with the product and the page they came from.
      </li>
      <li>
        <strong>Landing pages for social media ads</strong>, each with a hero product and
        the click to its Mercado Libre listing tracked in analytics.
      </li>
      <li>
        <strong>An in-house content manager</strong> so the marketing team can upload
        products, photos, catalogs, and points of sale without depending on us.
      </li>
    </ul>

    <h2>How we worked</h2>
    <p>
      The first version was live with the real catalog two weeks after the project was
      confirmed. From there, the site was completed on top of what the client could see:
      the marketing team's product spreadsheets were loaded automatically, and so were the
      photos, by product code and color, from their shared folders.
    </p>
    <p>
      Every change request was handled on the live site, not on mockups. The price stayed
      fixed from start to finish, including the coordination with their IT team for the
      domain switch.
    </p>

    <h2>The result</h2>
    <p>
      Since December 2026 the site has been live at{' '}
      <a href="https://www.cuyoplacas.com.ar">cuyoplacas.com.ar</a>, and the brand's other
      domains redirect there. The distributor system stays on its own server, with the
      same links as always, and inquiries from new retailers are recorded from day one.
    </p>
    <p>
      Does your company sell wholesale and your catalog isn't up to the task?{' '}
      <a href="mailto:hola@rubra.ar">Get in touch</a>.
    </p>
  </article>
)

export const post: BlogPost = {
  slug: 'platinum-muebles-catalogo-b2b',
  title: 'Un fabricante de muebles que renovó su web sin que sus distribuidores lo noten',
  description:
    'Platinum Muebles reemplazó su sitio por un catálogo de dos marcas que administra su propio equipo, sin interrumpir el sistema donde sus distribuidores descargan facturas.',
  date: '2026-12-04',
  category: 'Casos',
  readTime: 4,
  content: Content,
  title_en: 'A furniture manufacturer that rebuilt its website without its distributors noticing',
  description_en:
    'Platinum Muebles replaced its site with a two-brand catalog managed by its own team, without interrupting the system where its distributors download their invoices.',
  category_en: 'Case study',
  content_en: ContentEn,
}
