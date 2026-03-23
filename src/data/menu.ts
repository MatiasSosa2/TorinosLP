import type { IconType } from 'react-icons'
import {
  MdChildCare,
  MdDinnerDining,
  MdKebabDining,
  MdLocalFireDepartment,
  MdLocalPizza,
  MdOutdoorGrill,
  MdRestaurantMenu,
  MdTableRestaurant,
} from 'react-icons/md'
import { FaCheese, FaHamburger, FaIceCream, FaLeaf } from 'react-icons/fa'
import { GiChickenOven } from 'react-icons/gi'

export interface MenuItem {
  name: string
  description: string
  badge?: string
}

export interface MenuCategory {
  id: string
  title: string
  subtitle: string
  icon: IconType
  items: MenuItem[]
}

export const menuData: MenuCategory[] = [
  {
    id: 'entradas',
    title: 'Entradas',
    subtitle: 'Para arrancar la mesa',
    icon: MdRestaurantMenu,
    items: [
      { name: 'Empanada de Humita', description: 'Con salsa picante' },
      { name: 'Empanada de Ternera', description: 'Cortada a cuchillo con salsa yasgua' },
      { name: 'Rabas a la Romana', description: 'Con salsa tártara y alioli' },
      { name: 'Provoleta Clásica', description: 'Con orégano, aceite de oliva y tostada de focaccia' },
      { name: 'Provotorinos', description: 'Provoleta, rúcula, pesto de tomates secos y olivas negras', badge: 'Signature' },
      { name: 'Papas Rústicas', description: 'Salsa de quesos, verdeo y panceta asada' },
    ],
  },
  {
    id: 'tablas',
    title: 'Tablas para Compartir',
    subtitle: 'Ideales para la mesa',
    icon: FaCheese,
    items: [
      { name: 'Tabla Caliente de Quesos', description: 'Provoleta, tequeños de tybo, muzzarella apanada y croquetas de queso azul' },
      { name: 'Tabla Crocante de Mar', description: 'Merluza rebozada, rabas a la romana, gambas al ajillo y cazuela de mejillones' },
    ],
  },
  {
    id: 'achuras',
    title: 'Achuras & Embutidos',
    subtitle: 'El preludio de la parrilla',
    icon: MdKebabDining,
    items: [
      { name: 'Chorizo', description: 'Chorizo artesanal a la parrilla' },
      { name: 'Morcilla', description: 'Morcilla criolla a la brasa' },
      { name: 'Chinchulines Marinados', description: 'Crocantes y dorados a la parrilla' },
      { name: 'Riñón de Ternera', description: 'A la parrilla' },
      { name: 'Molleja a la Parrilla', description: 'Dorada y crocante' },
      { name: 'Tabla de Achuras', description: 'Molleja, riñón y chinchulines', badge: 'Para compartir' },
    ],
  },
  {
    id: 'brasas',
    title: 'Carne a las Brasas',
    subtitle: 'Incluye guarnición: papas fritas, ensalada mixta o de papa y huevo, puré de papas o kabutia',
    icon: MdOutdoorGrill,
    items: [
      { name: 'Bife de Chorizo', description: '500 grs', badge: 'Clásico' },
      { name: 'Medio Bife de Chorizo', description: '300 grs' },
      { name: 'Entraña a las Brasas', description: '500 grs' },
      { name: 'Medallón de Lomo', description: 'De ternera, 400 grs' },
      { name: 'T-Bone Steak', description: '600 grs de bife de chorizo con hueso y lomo', badge: 'Premium' },
      { name: 'Bondiola de Cerdo', description: '400 grs' },
      { name: 'Pollo Deshuesado', description: 'Cuarto de pollo a elección' },
      { name: 'Asado Banderita', description: '700 gr de asado cortado fino' },
      { name: 'Asado del Centro', description: '700 gr de escudo de asado a 3 costillas' },
      { name: 'Picaña a la Leña', description: 'Tapa de cuadril de 900 grs', badge: 'Para compartir' },
      { name: 'Mustang Steak', description: 'Bife fino de vacío de 900 grs', badge: 'Para compartir' },
      { name: 'Tomahawk', description: '1.2 Kg de bife ancho con costilla de asado', badge: 'Para compartir' },
      { name: 'Tabla de Carnes', description: 'Mustang, asado banderita, picaña y bife de chorizo', badge: 'Para compartir' },
    ],
  },
  {
    id: 'cocina',
    title: 'Cocina',
    subtitle: 'Platos de autor con identidad propia',
    icon: MdDinnerDining,
    items: [
      { name: 'Bife de Chorizo a la Plancha', description: 'Huevo a la plancha, pimiento asado, papas y panceta' },
      { name: 'Bife de Chorizo Verdeo', description: 'Con salsa de verdeo, papas fritas y jamón' },
      { name: 'Bife de Chorizo Mostaza', description: 'Con salsa de mostaza, puré de papas y puerro frito' },
      { name: 'Lomo con Panceta', description: 'Papas cuña y salsa de champiñones' },
      { name: 'Bondiola a la Cerveza Negra', description: 'Con boniato frito' },
      { name: 'Wok de Pollo', description: 'Salsa de soja, vegetales, brotes y arroz gohan' },
      { name: 'Muslo de Pollo a la Plancha', description: 'Puré de kabutia y salsa de verdeo' },
      { name: 'Berenjena a la Parmesana', description: 'Con tomate, fileto y muzzarella' },
      { name: 'Pesca Blanca', description: 'Salsa de espinacas y ratatouille asado' },
      { name: 'Canelones de Verdura', description: 'Y bechamel con salsa boloñesa' },
      { name: 'Cintas al Huevo', description: 'Con ragú de asado y pesto', badge: 'Recomendado' },
      { name: 'Ñoquis de Papa', description: 'Con salsa parisienne' },
      { name: 'Sorrentinos', description: 'De jamón y muzzarella, filetto y salsa blanca' },
    ],
  },
  {
    id: 'horno',
    title: 'Horno',
    subtitle: 'Pizzas flat artesanales',
    icon: MdLocalPizza,
    items: [
      { name: 'Pizza Flat Margherita', description: 'Muzzarella, salsa de tomate, albahaca' },
      { name: 'Pizza Flat Caramelizada', description: 'Cebolla caramelizada, queso azul y muzzarella' },
      { name: 'Pizza Flat Crudo', description: 'Muzzarella, rúcula, jamón crudo y parmesano' },
    ],
  },
  {
    id: 'kamado',
    title: 'Kamado',
    subtitle: 'Ahumados y parrilla especial',
    icon: MdLocalFireDepartment,
    items: [
      { name: 'Ribs Ahumadas', description: 'Barbacoa de porter y papa rellena', badge: 'Estrella' },
      { name: 'Brochette de Pollo', description: 'Con vegetales' },
      { name: 'Brochette de Lomo', description: 'Con vegetales' },
      { name: 'Salmón Rosado', description: 'Parrillada de vegetales y palta cremosa' },
      { name: 'Vegetales Asados', description: 'Aceite de hierbas y tofu' },
    ],
  },
  {
    id: 'milanesas',
    title: 'Milanesas',
    subtitle: 'Las de siempre, como nunca',
    icon: GiChickenOven,
    items: [
      { name: 'Milanesa de Ojo de Bife', description: 'Papas bastón y provenzal' },
      { name: 'Milanesa Fugazzetta', description: 'De ojo de bife con papas fritas' },
      { name: 'Milanesa Napolitana', description: 'De ojo de bife con papas fritas', badge: 'Clásico' },
      { name: 'Suprema de Pollo', description: 'Con papas fritas o puré' },
      { name: 'Suprema Napolitana', description: 'De pollo con papas fritas' },
      { name: 'Suprema Cuatro Quesos', description: 'De pollo con puré de papas' },
    ],
  },
  {
    id: 'burgers',
    title: 'Burgers, Sandwichs & Rolls',
    subtitle: 'Street food con alma de parrilla',
    icon: FaHamburger,
    items: [
      { name: 'Hamburguesa de Ternera', description: '120 grs, cheddar, panceta y BBQ' },
      { name: 'Hamburguesa Doble', description: '120 grs, queso azul, cebolla crispy y mayo de ajo' },
      { name: 'Doble Cheeseburger', description: 'Dos medallones de 120 grs, doble cheddar y BBQ', badge: 'Popular' },
      { name: 'Lomito', description: 'Provoleta, jamón, morrón asado y mayonesa de chimichurri' },
      { name: 'Crispy Chicken Burger', description: 'Pollo rebozado, queso fundido, rúcula y alioli' },
      { name: 'Wrap de Pollo Grillado', description: 'Espinaca, queso crema, champiñones y tomate grillado' },
    ],
  },
  {
    id: 'ensaladas',
    title: 'Ensaladas',
    subtitle: 'Frescura en cada plato',
    icon: FaLeaf,
    items: [
      { name: 'Ensalada de Rúcula', description: 'Peras, queso brie, remolachas y almendras' },
      { name: 'Caesar Salad', description: 'Con pollo salteado, panceta, croutones y parmesano' },
      { name: 'Ensalada de Hojas Verdes', description: 'Cherry, champignones, parmesano y mix de semillas' },
    ],
  },
  {
    id: 'infantil',
    title: 'Menú Infantil',
    subtitle: 'Para los más chicos',
    icon: MdChildCare,
    items: [
      { name: 'Milanesa', description: 'Con papas fritas o puré' },
      { name: 'Ñoquis o Fideos', description: 'Con fileto o crema' },
      { name: 'Pechuga a la Plancha', description: 'Con papas fritas o puré' },
    ],
  },
  {
    id: 'postres',
    title: 'Postres',
    subtitle: 'El broche de oro',
    icon: FaIceCream,
    items: [
      { name: 'Queso y Dulce', description: 'Queso y dulce artesanal' },
      { name: 'Flan Casero', description: 'Con dulce de leche y crema chantilly' },
      { name: 'Tiramisú Clásico', description: 'Con salsa de café y cacao' },
      { name: 'Triffle', description: 'De mousse de chocolate, frutos rojos y crema' },
      { name: 'Volcán de Chocolate', description: 'Con ganache blanca y helado de crema americana', badge: 'Favorito' },
      { name: 'Crumble', description: 'De manzanas y peras con helado' },
      { name: 'Panqueque', description: 'Con dulce de leche flambeado' },
      { name: 'Banana Split', description: 'Clásico banana split' },
      { name: 'Don Pedro', description: 'Whisky y helado' },
      { name: 'Helado de Dos Sabores', description: 'Dos bochas a elección' },
      { name: 'Bombón Helado', description: 'Bombón helado artesanal' },
    ],
  },
]

export const eatMarketProducts = [
  {
    category: 'Cortes Premium',
    items: [
      { name: 'Bife de Chorizo', weight: 'por kg' },
      { name: 'Entraña', weight: 'por kg' },
      { name: 'Vacío', weight: 'por pieza' },
      { name: 'Asado Banderita', weight: 'por kg' },
      { name: 'Picaña', weight: 'por pieza' },
      { name: 'Tomahawk', weight: 'por pieza' },
      { name: 'Bondiola de Cerdo', weight: 'por pieza' },
    ],
  },
  {
    category: 'Listos para la Parrilla',
    items: [
      { name: 'Brochettes de Lomo', weight: 'x4 unidades' },
      { name: 'Brochettes de Pollo', weight: 'x4 unidades' },
      { name: 'Hamburguesas de Ternera', weight: 'x4 unidades' },
      { name: 'Chorizos Artesanales', weight: 'x4 unidades' },
      { name: 'Morcillas', weight: 'x4 unidades' },
      { name: 'Pollo Deshuesado', weight: 'por pieza' },
    ],
  },
  {
    category: 'Acompañamientos',
    items: [
      { name: 'Chimichurri Casero', weight: '250ml' },
      { name: 'Salsa Criolla', weight: '250ml' },
      { name: 'Empanadas de Ternera', weight: 'x12 unidades' },
      { name: 'Empanadas de Humita', weight: 'x12 unidades' },
      { name: 'Pan Artesanal', weight: 'x6 unidades' },
      { name: 'Ensaladas Preparadas', weight: 'por porción' },
    ],
  },
]
