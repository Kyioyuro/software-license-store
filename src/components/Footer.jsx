import { Link } from 'react-router-dom';
import { contacto, equipo, linkWhatsApp } from '../data/catalogo';
import { IconoWhatsApp } from './Iconos';

export default function Footer() {
  return (
    <>
      {/* Botón flotante de WhatsApp (solo celular) */}
      <a
        href={linkWhatsApp('Hola, quiero información sobre sus servicios.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/50 md:hidden"
      >
        <IconoWhatsApp className="h-7 w-7" />
      </a>

      <footer className="border-t border-linea">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="" className="h-10 w-auto" />
              <span className="font-display text-lg font-semibold">Join Minds Kanan</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-tinta">
              Cámaras, redes, desarrollo web, reparación y licencias en {contacto.ciudad}.
            </p>
          </div>

          <div className="text-sm">
            <p className="font-display text-base font-semibold">Contacto</p>
            <ul className="mt-3 space-y-2 text-tinta">
              {equipo.map((persona) => (
                <li key={persona.nombre}>
                  <span className="block text-white/85">{persona.nombre}</span>
                  <a href={`tel:+52${persona.telefono.replace(/\s/g, '')}`} className="hover:text-white">{persona.telefono}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${contacto.correo}`} className="break-all hover:text-white">{contacto.correo}</a>
              </li>
            </ul>
          </div>

          <div className="text-sm">
            <p className="font-display text-base font-semibold">Información</p>
            <ul className="mt-3 space-y-2 text-tinta">
              <li><Link to="/preguntas-frecuentes" className="hover:text-white">Preguntas frecuentes</Link></li>
              <li><Link to="/terminos-y-condiciones" className="hover:text-white">Términos y condiciones</Link></li>
              <li><Link to="/aviso-de-privacidad" className="hover:text-white">Aviso de privacidad</Link></li>
            </ul>
          </div>
        </div>
        <p className="border-t border-linea py-5 text-center text-xs text-tinta/70">
          © {new Date().getFullYear()} Join Minds Kanan, {contacto.ciudad}
        </p>
      </footer>
    </>
  );
}
