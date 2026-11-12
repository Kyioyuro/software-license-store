import PaginaLegal, { Seccion, Lista } from '../components/PaginaLegal';
import { contacto } from '../data/catalogo';

export default function AvisoPrivacidad() {
  return (
    <PaginaLegal titulo="Aviso de privacidad" actualizacion="10 de noviembre de 2026">
      <Seccion titulo="1. Responsable de tus datos">
        <p>
          José Julián Soto Cabañas, persona física con actividad empresarial que opera bajo el nombre
          comercial <strong>Join Minds Kanan</strong> (en adelante, "Join Minds Kanan"), con domicilio en
          Puebla, Puebla, C.P. 72044, México, es responsable del tratamiento de tus datos personales conforme a
          la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.
        </p>
        <p>
          Contacto para temas de privacidad: <strong>{contacto.correo}</strong> · Tel. {contacto.telefonos[0]}
        </p>
      </Seccion>

      <Seccion titulo="2. Datos personales que recabamos">
        <p>
          Este sitio no tiene formularios ni crea cuentas de usuario. Recabamos datos únicamente cuando tú nos
          contactas por WhatsApp, teléfono o correo electrónico, o cuando contratas un producto o servicio:
        </p>
        <Lista
          items={[
            'Datos de identificación y contacto: nombre, número de teléfono y correo electrónico.',
            'Datos para facturación (solo si solicitas factura): RFC, nombre o razón social, régimen fiscal, código postal fiscal y uso de CFDI.',
            'Domicilio donde se realizará el servicio (instalaciones, reparaciones a domicilio).',
            'Información de tus equipos (marca, modelo, falla) necesaria para cotizar o reparar.',
          ]}
        />
        <p>No recabamos datos personales sensibles.</p>
      </Seccion>

      <Seccion titulo="3. ¿Para qué usamos tus datos?">
        <p>
          <strong>Finalidades necesarias</strong> (son indispensables para atenderte y no requieren tu
          consentimiento por derivar de la relación comercial que solicitas):
        </p>
        <Lista
          items={[
            'Responder tus mensajes y elaborar cotizaciones.',
            'Vender y entregar licencias de software, equipos y servicios que contrates.',
            'Agendar y realizar instalaciones, reparaciones y soporte técnico, en sitio o remoto.',
            'Emitir facturas (CFDI) y cumplir obligaciones fiscales.',
            'Dar seguimiento a garantías, aclaraciones y quejas.',
          ]}
        />
        <p>
          <strong>Finalidades adicionales</strong> (requieren tu consentimiento): enviarte promociones,
          novedades o recordatorios de mantenimiento. Puedes negarte en cualquier momento escribiendo "no deseo
          promociones" a nuestro WhatsApp o correo; esto no afectará los servicios que contrates.
        </p>
      </Seccion>

      <Seccion titulo="4. ¿Con quién compartimos tus datos?">
        <p>No vendemos ni rentamos tus datos. Solo se comparten cuando es necesario para atenderte:</p>
        <Lista
          items={[
            'Con el Servicio de Administración Tributaria (SAT) y el proveedor de certificación de facturas, cuando solicitas factura.',
            'Con proveedores o distribuidores de licencias y equipos, solo con los datos mínimos necesarios para entregar o activar lo que compraste.',
            'Con autoridades competentes, cuando la ley lo exija.',
          ]}
        />
      </Seccion>

      <Seccion titulo="5. Tus derechos ARCO">
        <p>
          Tienes derecho a <strong>Acceder</strong> a tus datos, <strong>Rectificarlos</strong> si son
          incorrectos, <strong>Cancelarlos</strong> cuando consideres que no se requieren y{' '}
          <strong>Oponerte</strong> a su uso para fines específicos. También puedes revocar tu consentimiento
          o limitar el uso de tus datos.
        </p>
        <p>
          Para ejercerlos, envía un correo a <strong>{contacto.correo}</strong> con: tu nombre, un medio para
          responderte, una copia de tu identificación, y la descripción clara de lo que solicitas. Te
          responderemos en un plazo máximo de 20 días hábiles.
        </p>
      </Seccion>

      <Seccion titulo="6. Cookies y tecnologías de rastreo">
        <p>
          Este sitio no utiliza cookies de publicidad ni herramientas de rastreo propias. El servicio de
          alojamiento (Vercel) puede registrar datos técnicos básicos como dirección IP y tipo de navegador por
          motivos de seguridad y funcionamiento. Al dar clic en un botón de WhatsApp saldrás a ese servicio, que
          se rige por su propio aviso de privacidad.
        </p>
      </Seccion>

      <Seccion titulo="7. Conservación y seguridad">
        <p>
          Conservamos tus datos solo el tiempo necesario para las finalidades descritas y para cumplir
          obligaciones legales (por ejemplo, fiscales). Aplicamos medidas razonables para protegerlos contra
          pérdida, uso o acceso no autorizado.
        </p>
      </Seccion>

      <Seccion titulo="8. Cambios a este aviso">
        <p>
          Cualquier cambio a este aviso de privacidad se publicará en esta misma página, indicando la fecha de
          la última actualización.
        </p>
      </Seccion>

      <Seccion titulo="9. Autoridad">
        <p>
          Si consideras que tu derecho a la protección de datos ha sido vulnerado, puedes acudir ante la
          Secretaría Anticorrupción y Buen Gobierno, autoridad en la materia.
        </p>
      </Seccion>
    </PaginaLegal>
  );
}
