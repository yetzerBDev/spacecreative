export const correo = 'proyectos@spacehn.com';
export const telefono = '+504 9382-8622';
export const whatsapp = '50493828622';

export const enlaceWhatsApp = (mensaje: string) =>
	`https://wa.me/${whatsapp}?text=${encodeURIComponent(mensaje)}`;
