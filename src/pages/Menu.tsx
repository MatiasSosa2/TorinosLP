import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, ChevronRight } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'
import BullSilhouette from '../components/BullSilhouette'
import FireParticles from '../components/FireParticles'
import { menuData } from '../data/menu'

const menuVisuals: Record<string, { image: string; kicker: string; note: string }> = {
  entradas: {
    image: 'https://images.pexels.com/photos/8279711/pexels-photo-8279711.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Mesa encendida',
    note: 'Empanadas, provoleta y entradas pensadas para abrir la mesa con carácter.',
  },
  tablas: {
    image: 'https://images.pexels.com/photos/5083913/pexels-photo-5083913.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Para compartir',
    note: 'Tablas calientes y crocantes para compartir y armar una mesa con volumen.',
  },
  achuras: {
    image: 'https://images.pexels.com/photos/8021124/pexels-photo-8021124.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Brasa pura',
    note: 'Chorizo, morcilla y achuras: el arranque clásico de una parrilla seria.',
  },
  brasas: {
    image: 'https://images.pexels.com/photos/13004116/pexels-photo-13004116.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Cortes premium',
    note: 'Bife, entraña, T-Bone, Tomahawk y cortes protagonistas de la casa.',
  },
  cocina: {
    image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Autor & técnica',
    note: 'Pastas y platos de cocina para sostener la experiencia más allá de la brasa.',
  },
  horno: {
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Salida caliente',
    note: 'Flat pizzas artesanales con masa, horno y toppings bien definidos.',
  },
  kamado: {
    image: 'https://images.pexels.com/photos/410648/pexels-photo-410648.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Humo & profundidad',
    note: 'Ribs ahumadas y piezas de kamado con una intensidad distinta.',
  },
  milanesas: {
    image: 'https://images.pexels.com/photos/20670978/pexels-photo-20670978.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Clásicos sólidos',
    note: 'Milanesas de ojo de bife y supremas hechas con lógica de plato fuerte.',
  },
  burgers: {
    image: 'https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Street con oficio',
    note: 'Hamburguesas, lomitos y wraps con lenguaje más callejero y mismo estándar.',
  },
  ensaladas: {
    image: 'https://images.pexels.com/photos/2092903/pexels-photo-2092903.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Contrapunto fresco',
    note: 'Rúcula, Caesar y hojas verdes para dar frescura y balance a la mesa.',
  },
  infantil: {
    image: 'https://images.pexels.com/photos/1527603/pexels-photo-1527603.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Simple y rico',
    note: 'Pasta, milanesa y pechuga en versiones simples, claras y bien hechas.',
  },
  postres: {
    image: 'https://images.pexels.com/photos/33813614/pexels-photo-33813614.jpeg?auto=compress&cs=tinysrgb&w=1400',
    kicker: 'Cierre alto',
    note: 'Volcán, tiramisú y postres para que el cierre tenga el mismo peso que la comida.',
  },
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].id)
  const currentCategory = menuData.find((c) => c.id === activeCategory)!
  const activeIndex = menuData.findIndex((c) => c.id === activeCategory)
  const currentVisual = menuVisuals[activeCategory] ?? menuVisuals.brasas

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-torinos-black relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/7474372/pexels-photo-7474372.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt="Plato premium de Torinos"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-torinos-gray-900/50 to-torinos-black" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.86)_0%,rgba(0,0,0,0.55)_40%,rgba(0,0,0,0.85)_100%)]" />
        <div className="absolute -right-32 -top-32">
          <BullSilhouette className="w-[500px] h-[500px] text-white" opacity={0.03} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-torinos-amber/[0.03] to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-torinos-amber text-xs tracking-[0.3em] uppercase"
          >
            Nuestra carta
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-[Bebas_Neue] text-6xl md:text-8xl tracking-wider mt-4 text-gradient"
          >
            Menú
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center justify-center gap-3 mt-4"
          >
            <div className="h-[1px] w-8 bg-torinos-amber/40" />
            <Flame size={14} className="text-torinos-amber" />
            <div className="h-[1px] w-8 bg-torinos-amber/40" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-torinos-gray-400 mt-4 text-lg max-w-2xl mx-auto"
          >
            +70 platos en 12 categorías. Cada plato es una pieza pensada
            para que la mesa sea una experiencia completa.
          </motion.p>
        </div>
      </section>

      {/* Category Tabs - scrollable */}
      <section className="sticky top-20 z-30 bg-torinos-black/95 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1 py-3 overflow-x-auto scrollbar-hide">
            {menuData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2.5 text-xs tracking-wider uppercase whitespace-nowrap transition-all duration-300 shrink-0 ${
                  activeCategory === cat.id
                    ? 'text-torinos-black bg-torinos-amber font-semibold'
                    : 'text-torinos-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <cat.icon className="mr-1.5 inline-block text-sm align-[-0.125em]" />
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-12 bg-torinos-black min-h-[60vh] relative">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.02]">
            <BullSilhouette className="w-[400px] h-[400px] text-white" opacity={1} />
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {/* Category Header */}
              <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px] lg:items-end">
                <div>
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-torinos-amber/20 font-[Bebas_Neue] text-6xl leading-none">
                      {String(activeIndex + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h2 className="font-[Bebas_Neue] text-4xl md:text-5xl tracking-wider text-white">
                        {currentCategory.title}
                      </h2>
                      <p className="text-torinos-gray-400 text-sm tracking-wider mt-1">
                        {currentCategory.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="h-[1px] bg-gradient-to-r from-torinos-amber/30 via-torinos-amber/10 to-transparent mt-4" />
                </div>
                <div className="relative overflow-hidden border border-white/10 bg-torinos-gray-900/40 min-h-[220px]">
                  <img
                    src={currentVisual.image}
                    alt={currentCategory.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-torinos-amber block">
                      {currentVisual.kicker}
                    </span>
                    <p className="text-sm text-torinos-gray-300 mt-2 leading-relaxed">
                      {currentVisual.note}
                    </p>
                  </div>
                </div>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
                {currentCategory.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="group border-b border-white/5 py-6 hover:bg-white/[0.02] px-4 -mx-4 transition-all duration-300 relative"
                  >
                    {/* Hover indicator */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-0 bg-torinos-amber group-hover:h-8 transition-all duration-300" />
                    
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-white font-medium group-hover:text-torinos-amber transition-colors duration-300">
                            {item.name}
                          </h3>
                          {item.badge && (
                            <span className="text-[9px] tracking-wider uppercase text-torinos-amber border border-torinos-amber/30 px-2 py-0.5 bg-torinos-amber/5 shrink-0">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-torinos-gray-400 text-sm mt-1 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Category count */}
              <div className="mt-8 text-center">
                <span className="text-torinos-gray-600 text-xs tracking-wider">
                  {currentCategory.items.length} {currentCategory.items.length === 1 ? 'plato' : 'platos'} en esta categoría
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Category quick nav - side dots (desktop only) */}
        <div className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-2">
          {menuData.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`group relative w-3 h-3 transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-torinos-amber scale-125'
                  : 'bg-white/10 hover:bg-white/30'
              }`}
              title={cat.title}
            >
              {/* Tooltip */}
              <span className="absolute right-5 top-1/2 -translate-y-1/2 whitespace-nowrap text-xs tracking-wider text-torinos-gray-400 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none bg-torinos-black/90 px-3 py-1 border border-white/10">
                {cat.title}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Note */}
      <section className="py-16 bg-torinos-gray-900/50 border-t border-white/5 relative overflow-hidden">
        <FireParticles />
        <SectionReveal className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-torinos-amber/40" />
            <Flame size={16} className="text-torinos-amber" />
            <div className="h-[1px] w-8 bg-torinos-amber/40" />
          </div>
          <p className="text-torinos-gray-300 text-sm leading-relaxed">
            Todos nuestros platos son elaborados con productos frescos y de primera calidad.
            Los cortes a la parrilla se cocinan sobre brasas de quebracho.
            Consultá con nuestro equipo por platos especiales del día.
          </p>
          <p className="text-torinos-gray-600 text-xs mt-4 tracking-wider uppercase">
            Los precios pueden variar. Consultá la carta en el local.
          </p>
          
          {/* Quick category links */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {menuData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id)
                  window.scrollTo({ top: 300, behavior: 'smooth' })
                }}
                className="text-[10px] tracking-wider uppercase text-torinos-gray-400 border border-white/10 px-3 py-1.5 hover:border-torinos-amber/30 hover:text-torinos-amber hover:bg-torinos-amber/5 transition-all flex items-center gap-1"
              >
                {cat.title}
                <ChevronRight size={10} />
              </button>
            ))}
          </div>
        </SectionReveal>
      </section>
    </PageTransition>
  )
}
