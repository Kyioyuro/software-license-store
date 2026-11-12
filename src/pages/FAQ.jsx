import Header from '../components/Header';
import Footer from '../components/Footer';

const preguntas = [
  {
    p: '¿Cómo compro una licencia?',
    r: 'Da clic en "Pedir por WhatsApp" en el producto que te interesa. Te confirmo disponibilidad, forma de pago y te la envío.',
  },
  {
    p: '¿Cuánto tarda la entrega de una licencia?',
    r: 'Normalmente el mismo día, en cuanto se confirma tu pago.',
  },
  {
    p: '¿Me ayudan a instalar el programa?',
    r: 'Sí. Te ayudo de forma remota por AnyDesk o TeamViewer, o en persona si estás en Puebla.',
  },
  {
    p: '¿Cuánto cuesta instalar cámaras de seguridad?',
    r: 'Depende del número de cámaras, la distancia del cableado y el lugar. Mándame mensaje y te hago una cotización sin compromiso.',
  },
  {
    p: '¿Reparan celulares de cualquier marca?',
    r: 'Sí, trabajo con todas las marcas. Envíame el modelo y la falla para darte precio.',
  },
  {
    p: '¿Dan factura?',
    r: 'Sí, puedo emitir factura. Pídela al momento de hacer tu pedido.',
  },
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="mx-auto max-w-4xl px-5 py-20">
        <h1 className="mb-12 font-display text-4xl font-bold md:text-5xl">Preguntas frecuentes</h1>
        <div className="space-y-4">
          {preguntas.map((q) => (
            <div key={q.p} className="chaflan bg-placa p-6">
              <h2 className="font-display text-xl font-semibold">{q.p}</h2>
              <p className="mt-3 text-tinta">{q.r}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
