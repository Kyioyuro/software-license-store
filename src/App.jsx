import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { Icono, IconoWhatsApp } from './components/Iconos';
import {
  categorias,
  equipo,
  productos,
  contacto,
  linkWhatsApp,
  mensajeProducto,
  formatoPrecio,
} from './data/catalogo';

const servicios = [
  { icono: 'camara', titulo: 'Cámaras de seguridad', texto: 'Kits con DVR y cámaras WiFi para casa y negocio. Las dejo funcionando y configuradas en tu celular.' },
  { icono: 'codigo', titulo: 'Páginas web y sistemas', texto: 'Sitios para que te encuentren y sistemas a la medida para inventario, ventas o clientes.' },
  { icono: 'wifi', titulo: 'Redes e internet', texto: 'Cableado, configuración de módem, WiFi y repetidores para que haya señal en todos lados.' },
  { icono: 'monitor', titulo: 'Reparación de computadoras', texto: 'Formateo con respaldo, limpieza, optimización y cambio de piezas. Todas las marcas.' },
  { icono: 'celular', titulo: 'Reparación de celulares', texto: 'Pantallas, baterías y centros de carga. Te doy precio con solo decirme el modelo.' },
  { icono: 'llave', titulo: 'Licencias y soporte remoto', texto: 'Office, Windows, antivirus y software profesional, con ayuda para instalar y activar.' },
];

const pasos = [
  { titulo: 'Me escribes', texto: 'Por WhatsApp me cuentas qué necesitas. Si es una reparación, mándame foto o el modelo.' },
  { titulo: 'Te cotizo', texto: 'Recibes el precio total por escrito, sin cargos escondidos, antes de pagar nada.' },
  { titulo: 'Lo resuelvo', texto: 'Instalo, reparo o te entrego tu licencia, y te dejo todo funcionando con garantía.' },
];

const preguntas = [
  { p: '¿Cómo compro una licencia?', r: 'Da clic en "Pedir por WhatsApp" en el producto que te interesa. Te confirmo disponibilidad y forma de pago, y te la envío el mismo día.' },
  { p: '¿Me ayudas a instalarla?', r: 'Sí. Te ayudo de forma remota por AnyDesk o TeamViewer, o en persona si estás en Puebla.' },
  { p: '¿Cuánto cuesta instalar cámaras?', r: 'Depende de cuántas cámaras sean, la distancia del cableado y el lugar. Mándame mensaje y te cotizo sin compromiso.' },
  { p: '¿Das factura?', r: 'Sí. Pídela al hacer tu pedido y mándame tus datos fiscales.' },
];

/* Logo con pistas de circuito que se dibujan al cargar la página */
function LogoCircuito() {
  const izq = [
    { d: 'M0 150 H170 L215 195 H330 L365 230 H415', y: 150, retraso: 0 },
    { d: 'M40 262 H245 L268 285 H415', y: 262, retraso: 0.15 },
    { d: 'M20 375 H205 L280 300 H415', y: 375, retraso: 0.3 },
  ];
  const der = [
    { d: 'M1000 150 H860 L815 195 H700 L665 230 H600', y: 150, retraso: 0.1 },
    { d: 'M960 262 H780 L757 285 H600', y: 262, retraso: 0.25 },
    { d: 'M980 375 H820 L790 345 H600', y: 375, retraso: 0.4 },
  ];
  return (
    <svg viewBox="0 0 1000 480" className="mx-auto w-full max-w-3xl" role="img" aria-label="Logo de Join Minds Kanan">
      <defs>
        <linearGradient id="gIzq" x1="0" x2="1">
          <stop offset="0" stopColor="#22b8ff" />
          <stop offset="1" stopColor="#3b5bff" />
        </linearGradient>
        <linearGradient id="gDer" x1="1" x2="0">
          <stop offset="0" stopColor="#c04dff" />
          <stop offset="1" stopColor="#7a3cf0" />
        </linearGradient>
      </defs>
      {izq.map((p, i) => (
        <g key={i}>
          <path d={p.d} className="pista" stroke="url(#gIzq)" strokeWidth="2.5" fill="none" style={{ animationDelay: `${p.retraso}s` }} />
          <circle cx={p.d.split(' ')[0].slice(1)} cy={p.y} r="7" className="nodo" stroke="#22b8ff" strokeWidth="2.5" fill="#000" style={{ animationDelay: `${p.retraso}s` }} />
        </g>
      ))}
      {der.map((p, i) => (
        <g key={i}>
          <path d={p.d} className="pista" stroke="url(#gDer)" strokeWidth="2.5" fill="none" style={{ animationDelay: `${p.retraso}s` }} />
          <circle cx={p.d.split(' ')[0].slice(1)} cy={p.y} r="7" className="nodo" stroke="#c04dff" strokeWidth="2.5" fill="#000" style={{ animationDelay: `${p.retraso}s` }} />
        </g>
      ))}
      <image href="/logo.png" x="300" y="85" width="400" height="296" className="logo-hero" />
    </svg>
  );
}

function TarjetaProducto({ producto }) {
  const categoria = categorias.find((c) => c.id === producto.categoria);
  const cotizar = producto.precio === null;

  return (
    <div className="marco chaflan">
      <div className="interior chaflan flex flex-col p-5">
        <div className="flex h-32 items-center justify-center bg-gradient-to-b from-white/[0.04] to-transparent">
          {producto.imagen ? (
            <img src={producto.imagen} alt={producto.nombre} loading="lazy" className="h-full w-full object-contain p-2" />
          ) : (
            <span className="chaflan-sm flex h-20 w-20 items-center justify-center bg-gradient-to-br from-azul/25 to-violeta/25 text-white">
              <Icono nombre={categoria?.icono} className="h-10 w-10" />
            </span>
          )}
        </div>
        <p className="mt-4 text-xs font-medium text-traza">{categoria?.nombre}</p>
        <h3 className="mt-1 font-display text-lg font-semibold leading-snug">{producto.nombre}</h3>
        <p className="mt-2 text-sm leading-relaxed text-tinta">{producto.desc}</p>
        <p className="mt-auto pt-5 font-display text-2xl font-bold">
          {cotizar ? <span className="text-xl text-tinta">Precio a cotizar</span> : formatoPrecio(producto)}
        </p>
        <a
          href={linkWhatsApp(mensajeProducto(producto))}
          target="_blank"
          rel="noopener noreferrer"
          className={`chaflan-sm mt-4 flex items-center justify-center gap-2 py-3 text-sm font-semibold transition ${
            cotizar ? 'bg-indigo/20 text-white hover:bg-indigo/30' : 'degradado text-white hover:brightness-110'
          }`}
        >
          <IconoWhatsApp className="h-4 w-4" />
          {cotizar ? 'Cotizar por WhatsApp' : 'Pedir por WhatsApp'}
        </a>
      </div>
    </div>
  );
}

export default function App() {
  const [filtro, setFiltro] = useState('todo');

  useEffect(() => {
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  const lista = filtro === 'todo' ? productos : productos.filter((p) => p.categoria === filtro);

  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      <Header />

      {/* HERO */}
      <section className="relative">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'radial-gradient(#8b9cff 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />
        <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo/25 blur-[110px]" />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-10 text-center md:pb-24 md:pt-14">
          <LogoCircuito />
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] md:text-6xl">
            <span className="texto-degradado">Conectamos tu casa y tu negocio con la tecnología que necesitas</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-tinta">
            Cámaras de seguridad, redes, páginas web, reparación de equipos y licencias de software. Todo en un solo lugar, en {contacto.ciudad}.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={linkWhatsApp('Hola, me gustaría una cotización.')}
              target="_blank"
              rel="noopener noreferrer"
              className="chaflan degradado flex w-full items-center justify-center gap-2 px-7 py-4 font-semibold sm:w-auto"
            >
              <IconoWhatsApp />
              Pedir cotización
            </a>
            <a href="#tienda" className="chaflan w-full bg-white/[0.07] px-7 py-4 font-semibold text-white transition hover:bg-white/[0.12] sm:w-auto">
              Ver tienda
            </a>
          </div>
          <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-tinta">
            {['Servicio a domicilio en Puebla', 'Factura disponible', 'Garantía por escrito'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icono nombre="palomita" className="h-4 w-4 text-traza" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICIOS: una placa de circuito, cada servicio es un nodo */}
      <section id="servicios" className="scroll-mt-20 border-t border-linea bg-placa/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Lo que hago</h2>
          <p className="mt-3 max-w-lg text-tinta">Desde la cámara en tu entrada hasta la página de tu negocio.</p>

          <div className="mt-12 grid gap-x-16 md:grid-cols-2">
            {[servicios.slice(0, 3), servicios.slice(3)].map((columna, c) => (
              <ul key={c} className="relative border-l border-dashed border-indigo/40 md:mt-0">
                {columna.map((s) => (
                  <li key={s.titulo} className="relative pb-10 pl-10 last:pb-6">
                    <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-traza bg-black" />
                    <span className="absolute left-2 top-[11px] h-px w-6 bg-indigo/50" />
                    <div className="flex items-center gap-3">
                      <span className="text-traza">
                        <Icono nombre={s.icono} className="h-7 w-7" />
                      </span>
                      <h3 className="font-display text-xl font-semibold">{s.titulo}</h3>
                    </div>
                    <p className="mt-2 max-w-md leading-relaxed text-tinta">{s.texto}</p>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* CÓMO TRABAJO */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Cómo trabajo</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="relative">
              <span className="font-display text-4xl font-bold text-indigo/70">{i + 1}</span>
              <h3 className="mt-1 font-display text-xl font-semibold">{p.titulo}</h3>
              <p className="mt-2 leading-relaxed text-tinta">{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* TIENDA */}
      <section id="tienda" className="scroll-mt-20 border-t border-linea">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="md:flex md:items-end md:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold md:text-4xl">Tienda</h2>
              <p className="mt-3 text-tinta">Elige una categoría y pide por WhatsApp.</p>
            </div>
            <p className="mt-2 text-sm text-tinta/80 md:mt-0">
              Precios en MXN con IVA incluido.{' '}
              <a href="/terminos-y-condiciones" className="underline hover:text-white">Ver términos</a>
            </p>
          </div>

          <div className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 md:flex-wrap">
            {[{ id: 'todo', nombre: 'Todo', icono: 'todo' }, ...categorias].map((c) => (
              <button
                key={c.id}
                onClick={() => setFiltro(c.id)}
                aria-pressed={filtro === c.id}
                className={`chaflan-sm flex shrink-0 items-center gap-2 px-4 py-2.5 text-sm font-semibold transition ${
                  filtro === c.id ? 'degradado text-white' : 'bg-placa text-tinta hover:text-white'
                }`}
              >
                <Icono nombre={c.icono} className="h-4 w-4" />
                {c.nombre}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {lista.map((p) => (
              <TarjetaProducto key={p.nombre} producto={p} />
            ))}
          </div>
        </div>
      </section>

      {/* QUIÉN ESTÁ DETRÁS */}
      <section className="border-t border-linea bg-placa/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1fr_1.3fr]">
          <div className="relative mx-auto w-56 md:w-72">
            <div className="absolute inset-0 rounded-full bg-violeta/20 blur-3xl" />
            <img src="/logo.png" alt="" loading="lazy" className="relative w-full" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Quiénes estamos detrás</h2>
            <p className="mt-5 text-lg leading-relaxed text-tinta">
              Soy José Julián Soto, estudiante de Ingeniería en Sistemas Computacionales. Fundé Join Minds Kanan
              para que no tengas que buscar a una persona distinta para cada cosa: el mismo equipo que instala tus
              cámaras te puede hacer la página de tu negocio o revivir tu laptop.
            </p>
            <p className="mt-4 leading-relaxed text-tinta">
              Trato directo, precios claros y seguimiento por WhatsApp después del servicio. Escríbele a
              cualquiera de los dos.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {equipo.map((persona) => (
                <li key={persona.nombre} className="chaflan bg-black/60 p-5">
                  <p className="text-sm font-medium text-traza">{persona.rol}</p>
                  <p className="mt-1 font-display text-lg font-semibold leading-snug">{persona.nombre}</p>
                  <a
                    href={linkWhatsApp('Hola, quiero información sobre sus servicios.', persona.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-traza"
                  >
                    <IconoWhatsApp className="h-4 w-4 text-[#25d366]" />
                    {persona.telefono}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PREGUNTAS */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Preguntas frecuentes</h2>
        <div className="mt-8 divide-y divide-linea border-y border-linea">
          {preguntas.map((q) => (
            <details key={q.p} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
                {q.p}
                <span className="text-2xl text-traza transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-tinta">{q.r}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24">
        <div className="chaflan degradado relative mx-auto max-w-5xl overflow-hidden px-8 py-14 text-center">
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }}
          />
          <h2 className="relative font-display text-3xl font-bold md:text-4xl">¿Tienes algo que instalar o reparar?</h2>
          <p className="relative mx-auto mt-4 max-w-md text-white/85">Mándame un mensaje y te respondo con una cotización.</p>
          <a
            href={linkWhatsApp('Hola, quiero información sobre sus servicios.')}
            target="_blank"
            rel="noopener noreferrer"
            className="chaflan-sm relative mt-8 inline-flex items-center gap-2 bg-black px-8 py-4 font-semibold text-white transition hover:bg-black/80"
          >
            <IconoWhatsApp />
            Escribir por WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
