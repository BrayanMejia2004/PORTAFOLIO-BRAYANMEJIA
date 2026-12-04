import type { ImageMetadata } from 'astro';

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
		slug: 'inventopro',
		folder: 'INVENTOPRO',
		title: 'InventoPro',
		year: '2026',
		discipline: 'Full-stack',
		summary:
			'Sistema de inventario y ventas para pymes, creado para reemplazar el cuaderno de la papelería de mi familia. Gestiona productos, stock, ventas, sucursales y facturas, con tres roles de acceso: owner, admin y cajero. Hoy está en uso real con cerca de 1.500 productos. Lo desarrollé con apoyo de IA, revisando cada pieza y corrigiendo los errores que surgieron en producción.',
		stack: ['Node', 'Express', 'MongoDB', 'Redis', 'Docker', 'RBAC'],
		live: 'https://sistemainventopro.vercel.app/login',
		status: 'En producción · Repositorio privado',
	},
	{
		slug: 'biblioteca-libre',
		folder: 'APPBIBLIOTECA',
		title: 'Biblioteca Libre',
		year: '2025',
		discipline: 'Full-stack',
		summary:
			'Sistema de gestión bibliotecaria con login por roles: explorar el catálogo, solicitar préstamos, reseñar libros y gestionar el perfil. Nació como mi proyecto de grado en Android Studio, desarrollado sin IA, y luego lo actualicé a una versión web responsiva con Spring Boot y React.',
		stack: ['Spring Boot', 'MongoDB', 'JWT', 'React 19', 'Responsive'],
		live: 'https://proyectobibliotecalibreuts.vercel.app/',
		href: 'https://www.figma.com/design/adddViPMojOi0Ll85wsfLC/PROYECTOS?node-id=1-341&t=ZEvTjnwbKJOXqUi8-1',
		github: 'https://github.com/BrayanMejia2004/PROYECTOBIBLIOTECALIBREUTS.git',
		linkLabel: 'Ver diseño en Figma',
	},
	{
		slug: 'landing-inventopro',
		folder: 'LANDING INVENTOPRO',
		title: 'Landing InventoPro',
		year: '2026',
		discipline: 'Diseño',
		summary:
			'Landing de producto para InventoPro: propuesta de valor, módulos, roles y captación de clientes.',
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
			'Ejercicio práctico: landing de conversión para motociclistas que están comparando modelos.',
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
			'Caso práctico basado en una pizzería real que ya no opera: landing con catálogo y diseño de app de pedidos a domicilio.',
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
		items: ['Java', 'Spring Boot', 'Node', 'Express', 'TypeScript'],
	},
	{
		label: 'Datos',
		items: ['MongoDB', 'Mongoose', 'Redis', 'PostgreSQL', 'MySQL'],
	},
	{
		label: 'Auth',
		items: ['JWT', 'Spring Security', 'bcrypt', 'zod'],
	},
	{
		label: 'Infra',
		items: ['Docker', 'Docker Compose', 'GitHub', 'GitHub Actions', 'Vercel', 'Render'],
	},
	{
		label: 'Frontend',
		items: ['React', 'Vite', 'TanStack Query', 'Tailwind', 'Astro'],
	},
	{
		label: 'Diseño',
		items: ['Figma', 'Design systems', 'Prototipado'],
	},
] as const;
