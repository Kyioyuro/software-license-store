// ============================================================
//  CATÁLOGO DE JOIN MINDS KANAN
//  Para cambiar un precio, edita el campo "precio".
//  Si un producto no tiene precio fijo, pon  precio: null
//  y la tarjeta mostrará el botón "Cotizar por WhatsApp".
// ============================================================

export const telefonoWhatsApp = '522218288063';

export const contacto = {
  telefonos: ['221 828 8063', '221 174 6102'],
  correo: 'joinmindskanan21@gmail.com',
  ciudad: 'Puebla, México',
  horario: 'Lunes a domingo, 9:00 AM - 10:00 PM',
};

// Personas del equipo que atienden a los clientes
export const equipo = [
  {
    nombre: 'José Julián Soto Cabañas',
    saludo: 'Julián',
    rol: 'Fundador',
    telefono: '221 828 8063',
    whatsapp: '522218288063',
  },
  {
    nombre: 'María de Jesús Cabrera Campos',
    saludo: 'María',
    rol: 'Técnica',
    telefono: '222 300 7763',
    whatsapp: '522223007763',
  },
];

export const categorias = [
  { id: 'office', nombre: 'Office', icono: 'documento' },
  { id: 'windows', nombre: 'Windows', icono: 'ventanas' },
  { id: 'profesional', nombre: 'Software profesional', icono: 'herramienta' },
  { id: 'antivirus', nombre: 'Antivirus', icono: 'escudo' },
  { id: 'camaras', nombre: 'Cámaras y seguridad', icono: 'camara' },
  { id: 'servicios', nombre: 'Servicios', icono: 'monitor' },
];

export const productos = [
  // ---------- OFFICE ----------
  { categoria: 'office', nombre: 'Office 2024 Pro Plus LTSC', precio: 559, desc: 'Word, Excel, PowerPoint, Outlook y más. 1 PC.', imagen: '/products/Office2024.png' },
  { categoria: 'office', nombre: 'Office 2021 Pro Plus', precio: 559, desc: 'La suite completa de Office para 1 PC.', imagen: '/products/Office2021.png' },
  { categoria: 'office', nombre: 'Office 2019 Pro Plus', precio: 559, desc: 'Ideal para equipos con Windows 10.' },
  { categoria: 'office', nombre: 'Microsoft 365 Personal (1 año)', precio: 639, desc: 'Funciona en PC y Mac. Incluye OneDrive.' },
  { categoria: 'office', nombre: 'Office 2021 para Mac Home & Business', precio: 1199, desc: 'Word, Excel, PowerPoint y Outlook para Mac.' },

  // ---------- WINDOWS ----------
  { categoria: 'windows', nombre: 'Windows 10 / 11 Pro', precio: 319, desc: 'Licencia digital con ayuda para activar.', imagen: '/products/win11.png' },
  { categoria: 'windows', nombre: 'Windows 10 / 11 Home', precio: 319, desc: 'Para uso en casa y escuela.' },
  { categoria: 'windows', nombre: 'Windows Server 2022 Standard', precio: 559, desc: 'Para servidores de oficina y negocio.' },

  // ---------- SOFTWARE PROFESIONAL ----------
  { categoria: 'profesional', nombre: 'Visio 2024 Professional', precio: 479, desc: 'Diagramas, planos y flujos de trabajo.' },
  { categoria: 'profesional', nombre: 'Project 2024', precio: 479, desc: 'Planeación y seguimiento de proyectos.' },
  { categoria: 'profesional', nombre: 'AutoCAD (Windows / Mac)', precio: 239, desde: true, desc: 'Versiones 2024 a 2027. Pregunta por la tuya.' },
  { categoria: 'profesional', nombre: 'CorelDRAW Technical Suite', precio: 559, desc: 'Diseño gráfico e ilustración técnica.' },
  { categoria: 'profesional', nombre: 'Nitro Pro PDF', precio: 559, desc: 'Crea, edita y convierte archivos PDF.' },

  // ---------- ANTIVIRUS ----------
  { categoria: 'antivirus', nombre: 'ESET NOD32 (1 año, 1 PC)', precio: 239, desc: 'Protección ligera y efectiva.' },
  { categoria: 'antivirus', nombre: 'Kaspersky Premium (1 año, 1 PC)', precio: 319, desc: 'Antivirus, protección web y más.' },
  { categoria: 'antivirus', nombre: 'McAfee Internet Security (10 dispositivos)', precio: 359, desc: 'Protege toda la familia por 1 año.' },
  { categoria: 'antivirus', nombre: 'Panda Dome Essential (1 año, 1 PC)', precio: 319, desc: 'Antivirus y firewall para Windows.' },
  { categoria: 'antivirus', nombre: 'Avast Premium (1 año, 1 PC)', precio: 209, desc: 'Protección completa a buen precio.' },

  // ---------- CÁMARAS (sin precio fijo = cotizar) ----------
  { categoria: 'camaras', nombre: 'Kit de 4 cámaras con DVR', precio: null, desc: 'Equipo, cableado e instalación. Ve tus cámaras desde el celular.' },
  { categoria: 'camaras', nombre: 'Kit de 2 cámaras con DVR', precio: null, desc: 'Ideal para entrada y patio o un local pequeño.' },
  { categoria: 'camaras', nombre: 'Cámara WiFi', precio: null, desc: 'Interior o exterior, se configura en tu celular.' },
  { categoria: 'camaras', nombre: 'Mantenimiento de cámaras', precio: null, desc: 'Revisión, limpieza y reconfiguración de tu sistema.' },

  // ---------- SERVICIOS (cotizar) ----------
  { categoria: 'servicios', nombre: 'Página web para tu negocio', precio: null, desc: 'Sitio rápido, adaptable a celular y con botón de WhatsApp.' },
  { categoria: 'servicios', nombre: 'Sistemas web y apps', precio: null, desc: 'Inventarios, control de clientes, ventas y más.' },
  { categoria: 'servicios', nombre: 'Reparación de celulares', precio: null, desc: 'Pantallas, centros de carga, baterías. Todas las marcas.' },
  { categoria: 'servicios', nombre: 'Reparación y formateo de PC', precio: null, desc: 'Formateo con respaldo, limpieza y optimización.' },
  { categoria: 'servicios', nombre: 'Redes e internet', precio: null, desc: 'Instalación de red, WiFi y puntos de acceso.' },
  { categoria: 'servicios', nombre: 'Soporte remoto', precio: null, desc: 'Instalación y activación de programas sin salir de casa.' },
];

export function linkWhatsApp(mensaje, numero = telefonoWhatsApp) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

export function mensajeProducto(producto) {
  if (producto.precio === null) {
    return `Hola, vi "${producto.nombre}" en la página de Join Minds Kanan y me gustaría una cotización.`;
  }
  return `Hola, vi "${producto.nombre}" en la página de Join Minds Kanan (${formatoPrecio(producto)}). ¿Me puedes dar más información?`;
}

export function formatoPrecio(producto) {
  const texto = `$${producto.precio.toLocaleString('es-MX')} MXN`;
  return producto.desde ? `Desde ${texto}` : texto;
}
