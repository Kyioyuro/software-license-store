import { Link } from 'react-router-dom';
import PaginaLegal, { Seccion, Lista } from '../components/PaginaLegal';
import { contacto } from '../data/catalogo';

export default function Terminos() {
  return (
    <PaginaLegal titulo="Términos y condiciones de uso y venta" actualizacion="10 de noviembre de 2026">
      <Seccion titulo="1. Quiénes somos">
        <p>
          Este sitio es operado por José Julián Soto Cabañas bajo el nombre comercial{' '}
          <strong>Join Minds Kanan</strong>, con domicilio en Puebla, Puebla, C.P. 72044, México. Contacto:{' '}
          {contacto.telefonos.join(' / ')} · {contacto.correo}. Horario de atención: {contacto.horario}.
        </p>
        <p>
          Al usar este sitio o contratar nuestros productos y servicios aceptas estos términos. Si no estás de
          acuerdo, te pedimos no utilizarlo.
        </p>
      </Seccion>

      <Seccion titulo="2. Uso del sitio">
        <Lista
          items={[
            'El sitio es informativo: muestra nuestros servicios y un catálogo de productos. Las compras no se pagan en el sitio; se acuerdan por WhatsApp, teléfono o correo.',
            'Te comprometes a usar el sitio de forma lícita y a no intentar dañarlo, copiarlo de forma masiva o usarlo para fines fraudulentos.',
            'Los textos, diseño y logotipo de Join Minds Kanan son de nuestra propiedad. Las marcas de terceros (Microsoft, Office, Windows, Autodesk, Kaspersky, ESET, etc.) pertenecen a sus respectivos dueños y se mencionan solo para identificar los productos. Join Minds Kanan no está afiliado a dichas empresas.',
            'Las imágenes de productos son ilustrativas.',
          ]}
        />
      </Seccion>

      <Seccion titulo="3. Precios">
        <Lista
          items={[
            'Todos los precios están en pesos mexicanos (MXN) e incluyen IVA.',
            'Los precios pueden cambiar sin previo aviso, pero se respeta el precio confirmado al momento de tu pedido.',
            'Los productos y servicios marcados como "Precio a cotizar" se cotizan de forma personalizada. La cotización indicará el precio total, lo que incluye y su vigencia (15 días naturales, salvo que se indique otra cosa).',
            'Si un servicio requiere traslado fuera de la zona habitual o material adicional, se te informará el costo antes de realizarlo.',
          ]}
        />
      </Seccion>

      <Seccion titulo="4. Proceso de compra y pago">
        <Lista
          items={[
            'Elige el producto o servicio y escríbenos por WhatsApp. Te confirmaremos disponibilidad, precio total y forma de pago antes de que pagues.',
            'Formas de pago: transferencia bancaria, depósito o efectivo (este último solo en servicios presenciales). Se te indicarán los datos al confirmar tu pedido.',
            'En instalaciones de cámaras, redes o desarrollo de software puede solicitarse un anticipo, que se indicará por escrito en la cotización.',
            'Si necesitas factura, solicítala al hacer tu pedido y proporciona tus datos fiscales.',
          ]}
        />
      </Seccion>

      <Seccion titulo="5. Entrega de licencias de software">
        <Lista
          items={[
            'Las licencias son productos digitales. Se entregan por WhatsApp o correo electrónico normalmente el mismo día en que se confirma el pago, dentro del horario de atención.',
            'Antes de comprar, verifica que tu equipo cumple los requisitos del programa (sistema operativo, versión de 32 o 64 bits, etc.). Si tienes dudas, pregúntanos.',
            'Ofrecemos ayuda para la instalación y activación, de forma remota (AnyDesk o TeamViewer) o presencial en Puebla.',
            'Cada licencia es para el número de equipos indicado en su descripción.',
          ]}
        />
      </Seccion>

      <Seccion titulo="6. Cancelaciones, cambios y reembolsos">
        <Lista
          items={[
            'Licencias: puedes cancelar sin costo antes de que se te entregue la clave. Una vez entregada, no hay devolución, salvo que la licencia no funcione.',
            'Si una licencia no se puede activar y no logramos resolverlo, te la reemplazamos por otra o te devolvemos tu dinero, a tu elección.',
            'Servicios agendados: puedes cancelar o reagendar avisando con al menos 24 horas de anticipación. Si ya se compró material específico para tu instalación, el costo de ese material podrá descontarse del anticipo.',
            'Los reembolsos se realizan por el mismo medio de pago en un plazo máximo de 10 días hábiles.',
          ]}
        />
      </Seccion>

      <Seccion titulo="7. Garantías">
        <Lista
          items={[
            'Reparaciones, instalaciones y mantenimientos tienen 90 días naturales de garantía en mano de obra, contados desde la entrega. Si la falla se debe a nuestro trabajo, la corregimos sin costo.',
            'Los equipos nuevos (cámaras, DVR, piezas) cuentan con la garantía del fabricante, que te ayudamos a hacer válida.',
            'La garantía no cubre daños por golpes, humedad, variaciones de voltaje, mal uso o equipos abiertos o manipulados por terceros después de nuestro servicio.',
            'En reparaciones de celulares y computadoras no somos responsables por información que no haya sido respaldada; te recomendamos hacer respaldo antes de entregar tu equipo. Cuando el servicio lo requiera, te avisaremos antes de borrar información.',
          ]}
        />
      </Seccion>

      <Seccion titulo="8. Desarrollo de páginas web y software">
        <p>
          Los alcances, tiempos de entrega, número de revisiones, costos de dominio y hospedaje, y la propiedad
          del código se acuerdan por escrito en la cotización o contrato de cada proyecto.
        </p>
      </Seccion>

      <Seccion titulo="9. Responsabilidad">
        <p>
          Hacemos lo posible para que la información del sitio sea correcta y esté actualizada. Join Minds
          Kanan no se hace responsable por interrupciones del sitio ajenas a su control ni por el contenido de
          sitios de terceros a los que enlazamos (por ejemplo, WhatsApp).
        </p>
      </Seccion>

      <Seccion titulo="10. Privacidad">
        <p>
          El uso de tus datos personales se explica en nuestro{' '}
          <Link to="/aviso-de-privacidad" className="text-traza underline">
            aviso de privacidad
          </Link>
          .
        </p>
      </Seccion>

      <Seccion titulo="11. Aclaraciones, quejas y legislación aplicable">
        <p>
          Para cualquier aclaración o queja escríbenos a {contacto.correo} o por WhatsApp; te responderemos en
          un máximo de 5 días hábiles. Estos términos se rigen por las leyes de México, incluida la Ley Federal
          de Protección al Consumidor. Puedes acudir a la Procuraduría Federal del Consumidor (PROFECO) para
          hacer valer tus derechos. Para cualquier controversia, las partes se someten a los tribunales
          competentes de la ciudad de Puebla, Puebla.
        </p>
      </Seccion>

      <Seccion titulo="12. Cambios a estos términos">
        <p>
          Podemos actualizar estos términos. La versión vigente siempre estará publicada en esta página con su
          fecha de actualización, y los cambios no afectan pedidos ya confirmados.
        </p>
      </Seccion>
    </PaginaLegal>
  );
}
