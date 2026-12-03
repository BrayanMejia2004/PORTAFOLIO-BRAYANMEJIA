import type { ImageMetadata } from 'astro';

/**
 * Imágenes de proyectos.
 *
 * Convención:  src/assets/Imagenes/<CARPETA>/<archivo>.<ext>
 * Ejemplo:     src/assets/Imagenes/APPBIBLIOTECA/BIBLIOTECA1.webp
 *
 * Cada proyecto declara su `folder`. Se cargan con glob: si la carpeta no
 * existe o está vacía, el build NO se rompe y la tarjeta muestra el marco
 * de "vista previa pendiente". Para sumar imágenes alcanza con soltarlas
 * en la carpeta correspondiente.
 */
const modules = {
	...import.meta.glob<{ default: ImageMetadata }>(
		'/src/assets/Imagenes/**/*.webp',
		{ eager: true },
	),
	...import.meta.glob<{ default: ImageMetadata }>(
		'/src/assets/Imagenes/**/*.png',
		{ eager: true },
	),
	...import.meta.glob<{ default: ImageMetadata }>(
		'/src/assets/Imagenes/**/*.jpg',
		{ eager: true },
	),
	...import.meta.glob<{ default: ImageMetadata }>(
		'/src/assets/Imagenes/**/*.jpeg',
		{ eager: true },
	),
};

const imagesByFolder = new Map<string, ImageMetadata[]>();

for (const path of Object.keys(modules).sort((a, b) => a.localeCompare(b))) {
	const folder = path.split('/').at(-2);
	if (!folder) continue;

	const list = imagesByFolder.get(folder) ?? [];
	list.push(modules[path].default);
	imagesByFolder.set(folder, list);
}

/** Imágenes de un proyecto, ordenadas por nombre de archivo. */
export function projectImages(folder: string): ImageMetadata[] {
	return imagesByFolder.get(folder) ?? [];
}

export type Discipline = 'Full-stack' | 'Diseño';

export interface Project {
	slug: string;
	/** Carpeta dentro de src/assets/Imagenes/ que contiene sus capturas. */
	folder: string;
	title: string;
	year: string;
	discipline: Discipline;
	summary: string;
	stack: string[];
	href?: string;
	linkLabel?: string;
	live?: string;
	proto?: string;
	github?: string;
	status?: string;
}

export const projects: Project[] = [
	{
		slug: 'inventario-pro',
		folder: 'INVENTOPRO',
		title: 'Inventario Pro',
		year: '2026',
		discipline: 'Full-stack',
		summary:
			'SaaS multitenant de inventario para pymes medianas y pequeñas. Tres roles con permisos distintos owner, admin y cajero. Administra productos, ventas, stock, sucursales y descarga de fracturas de forma sencilla.',
		stack: ['Node', 'Express', 'MongoDB', 'Redis', 'Docker', 'RBAC'],
		live: 'https://sistemainventopro.vercel.app/login',
		github: '',
		status: 'En producción · Repositorio privado',
	},
	{
		slug: 'biblioteca-libre',
		folder: 'APPBIBLIOTECA',
		title: 'Biblioteca Libre',
		year: '2025',
		discipline: 'Full-stack',
		summary:
			'Sistema de gestión bibliotecaria con autenticación por roles. Interfaz responsiva, de escritorio a móvil. Con funciones de Explorar catálogo, Solicitar préstamos, Gestionar perfil, Reseñar libros',
		stack: ['Spring Boot', 'MongoDB', 'JWT', 'React 19', 'Responsive'],
		live: 'https://proyectobibliotecalibreuts.vercel.app/',
		href: 'https://www.figma.com/design/adddViPMojOi0Ll85wsfLC/PROYECTOS?node-id=1-341&t=ZEvTjnwbKJOXqUi8-1',
		github: 'https://github.com/BrayanMejia2004/PROYECTOBIBLIOTECALIBREUTS.git',
		linkLabel: 'Ver diseño en Figma',
	},
	{
		slug: 'landing-inventario-pro',
		folder: 'LANDING INVENTOPRO',
		title: 'Landing Inventario Pro',
		year: '2026',
		discipline: 'Diseño',
		summary:
			'Landing de producto para Inventario Pro: propuesta de valor, módulos, roles y captación de clientes.',
		stack: ['Figma', 'Landing', 'CRO'],
		proto:
			'https://www.figma.com/proto/adddViPMojOi0Ll85wsfLC/PROYECTOS?node-id=114-86&t=fAeEO3ycCnGRVVUl-1',
		href: 'https://www.figma.com/design/adddViPMojOi0Ll85wsfLC/PROYECTOS?node-id=114-86&t=fAeEO3ycCnGRVVUl-1',
		linkLabel: 'Ver diseño en Figma',
	},
	{
		slug: 'yamaha-xtz150',
		folder: 'LANDINGYAMAHA',
		title: 'Yamaha XTZ150',
		year: '2025',
		discipline: 'Diseño',
		summary:
			'Landing de conversión para la Yamaha XTZ150, pensada para motociclistas en búsqueda activa.',
		stack: ['Figma', 'Landing', 'CRO'],
		proto:
			'https://www.figma.com/proto/adddViPMojOi0Ll85wsfLC/PROYECTOS?node-id=1-6227&t=fAeEO3ycCnGRVVUl-1',
		href: 'https://www.figma.com/design/adddViPMojOi0Ll85wsfLC/PROYECTOS?node-id=1-6227&t=ZEvTjnwbKJOXqUi8-1',
		linkLabel: 'Ver diseño en Figma',
	},
	{
		slug: 'intercom-pro',
		folder: 'LANDINGINTERCOMPRO',
		title: 'Intercom Pro',
		year: '2024',
		discipline: 'Diseño',
		summary:
			'Landing para vender intercomunicadores Bluetooth para cascos de moto, enfocada en conversión.',
		stack: ['Figma', 'E-commerce', 'CRO'],
		proto:
			'https://www.figma.com/proto/adddViPMojOi0Ll85wsfLC/PROYECTOS?node-id=0-1&t=fAeEO3ycCnGRVVUl-1',
		href: 'https://www.figma.com/design/adddViPMojOi0Ll85wsfLC/PROYECTOS?node-id=0-1&t=D0AUo1UIsQUhWRl8-1',
		linkLabel: 'Ver diseño en Figma',
	},
	{
		slug: 'pizzeria-boff',
		folder: 'PAGINA PIZZERIA',
		title: 'Pizzería BOFF',
		year: '2026',
		discipline: 'Diseño',
		summary:
			'Landing de pizzería con catálogo de pizzas y bebidas, quiénes son, más el diseño de la app de pedidos a domicilio.',
		stack: ['Figma', 'Landing', 'App móvil', 'E-commerce'],
		proto:
			'https://www.figma.com/proto/YQRb1gL4c4W3p8zsXRBsfW/App-Pizzeria?node-id=0-1&t=xuWMYodcb82tDPEU-1',
		href: 'https://www.figma.com/design/YQRb1gL4c4W3p8zsXRBsfW/App-Pizzeria?node-id=0-1&t=xuWMYodcb82tDPEU-1',
		linkLabel: 'Ver diseño en Figma',
	},
];

export const stackGroups = [
	{
		label: 'Backend',
		items: ['Java 17', 'Spring Boot', 'Node', 'Express', 'TypeScript'],
	},
	{
		label: 'Datos',
		items: ['MongoDB', 'Mongoose', 'Redis'],
	},
	{
		label: 'Auth',
		items: ['JWT', 'Spring Security', 'bcrypt', 'zod'],
	},
	{
		label: 'Infra',
		items: ['Docker', 'Docker Compose', 'GitHub Actions', 'Vercel'],
	},
	{
		label: 'Frontend',
		items: ['React 19', 'Vite', 'TanStack Query', 'Tailwind', 'Astro'],
	},
	{
		label: 'Diseño',
		items: ['Figma', 'Design systems', 'Prototipado', 'UX research'],
	},
] as const;
