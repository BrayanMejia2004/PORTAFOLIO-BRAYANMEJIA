
export const site = {
	name: 'Brayan Mejía',
	firstName: 'Brayan',
	lastName: 'Mejía',
	role: 'Tecnólogo e Ingeniero de sistemas Full-stack y UX/UI',
	/** Título para la pestaña y los resultados de búsqueda. */
	seoTitle: 'Brayan Mejía | Tecnólogo e ingeniero de sistemas UX/UI',
	/** Cargo declarado en los datos estructurados. */
	jobTitle: 'Ingeniero de sistemas, desarrollador full-stack y diseñador UX/UI',
	description:
		'Tecnólogo e Ingeniero de sistemas. Desarrollo productos web full-stack y los diseño en Figma, desde la interfaz hasta el despliegue.',
	location: 'Bucaramanga, Colombia',
	email: 'brayanymortega@gmail.com',
	/** Solo dígitos, con indicativo de país. */
	phone: '573024550409',
	phoneLabel: '+57 302 455 0409',
	availability: 'Disponible para roles full-time',
	mode: 'Remoto o híbrido desde Bucaramanga',

	linkedin: 'https://www.linkedin.com/in/brayan-yesid-mejia-ortega/',
	instagram: 'https://www.instagram.com/brayanmejia_ux_ui/',

	/** Si queda vacío, el enlace a GitHub no se renderiza en ninguna parte. */
	github: 'https://github.com/BrayanMejia2004',

	/** Texto precargado en WhatsApp. */
	whatsappMessage:
		'Hola Brayan, vi tu portafolio y quiero hablarte de una oportunidad.',
	/** Asunto y cuerpo precargados del correo. */
	mailSubject: 'Oportunidad laboral — [empresa]',
	mailBody:
		'Hola Brayan,\n\nSoy [nombre] de [empresa]. Quiero hablarte de [rol].\n\nSaludos,',
} as const;

export const whatsappUrl = `https://wa.me/${site.phone}?text=${encodeURIComponent(
	site.whatsappMessage,
)}`;

export const mailtoUrl = `mailto:${site.email}?subject=${encodeURIComponent(
	site.mailSubject,
)}&body=${encodeURIComponent(site.mailBody)}`;
