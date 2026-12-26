export const correo = 'proyectos@spacehn.com';
export const telefono = '+504 9382-8622';
export const whatsapp = '50493828622';
export const whatsappJesus = '50495785916';

export const portafolio = '/portafolio-space-creative.pdf';

export const enlaceWhatsApp = (mensaje: string, numero = whatsapp) =>
	`https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
