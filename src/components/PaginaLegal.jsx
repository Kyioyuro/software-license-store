import Header from './Header';
import Footer from './Footer';

// Plantilla para las páginas legales (aviso de privacidad, términos)
export default function PaginaLegal({ titulo, actualizacion, children }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <article className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="font-display text-3xl font-bold md:text-4xl">{titulo}</h1>
        <p className="mt-3 text-sm text-tinta/70">Última actualización: {actualizacion}</p>
        <div className="legal mt-10 space-y-4 leading-relaxed text-white/85">{children}</div>
      </article>
      <Footer />
    </div>
  );
}

export function Seccion({ titulo, children }) {
  return (
    <section className="pt-4">
      <h2 className="mb-3 font-display text-xl font-semibold text-white">{titulo}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function Lista({ items }) {
  return (
    <ul className="list-disc space-y-1 pl-6">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
