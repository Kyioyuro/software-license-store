import Header from '../components/Header';
import Footer from '../components/Footer';
import { contacto, equipo, linkWhatsApp } from '../data/catalogo';
import { IconoWhatsApp } from '../components/Iconos';

export default function Contacto() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="mx-auto max-w-4xl px-5 py-20">
        <h1 className="mb-6 font-display text-4xl font-bold md:text-5xl">Contacto</h1>
        <p className="mb-10 text-lg text-tinta">
          Cotizaciones de cámaras, páginas web, reparaciones y licencias. Escríbenos por el medio que prefieras.
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          {equipo.map((persona) => (
            <div key={persona.nombre} className="chaflan bg-placa p-8">
              <p className="text-sm font-medium text-traza">{persona.rol}</p>
              <h2 className="mt-1 font-display text-2xl font-semibold">{persona.nombre}</h2>
              <a
                href={`tel:+52${persona.telefono.replace(/\s/g, '')}`}
                className="mt-4 block text-lg text-white/85 hover:text-traza"
              >
                📞 {persona.telefono}
              </a>
              <a
                href={linkWhatsApp(`Hola ${persona.saludo}, quiero información sobre sus servicios.`, persona.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 chaflan-sm degradado px-6 py-3 font-semibold"
              >
                <IconoWhatsApp className="h-4 w-4" />
                Escribir por WhatsApp
              </a>
            </div>
          ))}

          <div className="chaflan bg-placa p-8 md:col-span-2">
            <h2 className="mb-4 font-display text-2xl font-semibold">Correo y horario</h2>
            <a href={`mailto:${contacto.correo}`} className="block break-all text-lg text-white/85 hover:text-traza">
              ✉️ {contacto.correo}
            </a>
            <p className="mt-4 text-tinta">📞 Otro teléfono: {contacto.telefonos[1]}</p>
            <p className="mt-2 text-tinta">🕘 {contacto.horario}</p>
            <p className="mt-2 text-tinta">📍 {contacto.ciudad}</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
