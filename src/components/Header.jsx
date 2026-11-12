import { useState } from 'react';
import { Link } from 'react-router-dom';
import { linkWhatsApp } from '../data/catalogo';
import { Icono, IconoWhatsApp } from './Iconos';

const enlaces = [
  { texto: 'Servicios', to: '/#servicios' },
  { texto: 'Tienda', to: '/#tienda' },
  { texto: 'Preguntas', to: '/preguntas-frecuentes' },
  { texto: 'Contacto', to: '/contacto' },
];

export default function Header() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-linea/80 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setAbierto(false)}>
          <img src="/logo.png" alt="" className="h-9 w-auto md:h-10" />
          <span className="font-display text-lg font-semibold tracking-wide md:text-xl">Join Minds Kanan</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-tinta md:flex">
          {enlaces.map((e) => (
            <a key={e.texto} href={e.to} className="transition-colors hover:text-white">
              {e.texto}
            </a>
          ))}
          <a
            href={linkWhatsApp('Hola, quiero información sobre sus servicios.')}
            target="_blank"
            rel="noopener noreferrer"
            className="chaflan-sm degradado flex items-center gap-2 px-4 py-2 font-semibold text-white"
          >
            <IconoWhatsApp className="h-4 w-4" />
            Escríbeme
          </a>
        </nav>

        <button
          onClick={() => setAbierto(!abierto)}
          className="p-1 text-white md:hidden"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
        >
          <Icono nombre={abierto ? 'cerrar' : 'menu'} className="h-7 w-7" />
        </button>
      </div>

      {abierto && (
        <nav className="border-t border-linea bg-black px-5 py-4 md:hidden">
          {enlaces.map((e) => (
            <a
              key={e.texto}
              href={e.to}
              onClick={() => setAbierto(false)}
              className="block border-b border-linea/60 py-3 font-display text-lg last:border-0"
            >
              {e.texto}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
