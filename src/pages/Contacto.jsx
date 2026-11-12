import Header from '../components/Header';
import Footer from '../components/Footer';
import { contacto, linkWhatsApp } from '../data/catalogo';

export default function Contacto() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="mx-auto max-w-4xl px-5 py-20">
        <h1 className="mb-6 font-display text-4xl font-bold md:text-5xl">Contacto</h1>
        <p className="mb-10 text-lg text-tinta">
          Cotizaciones de cámaras, páginas web, reparaciones y licencias. Escríbeme por el medio que prefieras.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="chaflan bg-placa p-8">
            <h2 className="mb-4 font-display text-2xl font-semibold">WhatsApp y teléfono</h2>
            {contacto.telefonos.map((t) => (
              <a key={t} href={`tel:+52${t.replace(/\s/g, '')}`} className="block text-lg text-white/85 hover:text-traza">
                📞 {t}
              </a>
            ))}
            <a
              href={linkWhatsApp('Hola, quiero información sobre sus servicios.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block chaflan-sm degradado px-6 py-3 font-semibold"
            >
              Abrir WhatsApp
            </a>
          </div>

          <div className="chaflan bg-placa p-8">
            <h2 className="mb-4 font-display text-2xl font-semibold">Correo y horario</h2>
            <a href={`mailto:${contacto.correo}`} className="block break-all text-lg text-white/85 hover:text-traza">
              ✉️ {contacto.correo}
            </a>
            <p className="mt-4 text-tinta">🕘 {contacto.horario}</p>
            <p className="mt-2 text-tinta">📍 {contacto.ciudad}</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
