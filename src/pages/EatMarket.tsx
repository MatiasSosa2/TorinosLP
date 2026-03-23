import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingBag, ArrowRight, Package, Truck } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'
import BullSilhouette from '../components/BullSilhouette'
import { eatMarketProducts } from '../data/menu'
import eatMarketImage from '../assets/eatMarketing.png'
import carnesImage from '../assets/carnes.png'
import carne2Image from '../assets/Carne2.jpg'

const stockMarketMedia = {
  hero: 'https://images.pexels.com/photos/8444102/pexels-photo-8444102.jpeg?auto=compress&cs=tinysrgb&w=1800',
  showcase: 'https://images.pexels.com/photos/7052226/pexels-photo-7052226.jpeg?auto=compress&cs=tinysrgb&w=1400',
  premiumCuts: 'https://images.pexels.com/photos/65175/pexels-photo-65175.jpeg?auto=compress&cs=tinysrgb&w=1400',
  specialOrders: 'https://images.pexels.com/photos/13279395/pexels-photo-13279395.jpeg?auto=compress&cs=tinysrgb&w=1400',
}

export default function EatMarket() {
  const marketFeatures = [
    {
      icon: ShoppingBag,
      title: 'Calidad Premium',
      desc: 'Los mismos cortes que servimos en la mesa, seleccionados con criterio.',
      image: stockMarketMedia.premiumCuts,
    },
    {
      icon: Package,
      title: 'Listos para Llevar',
      desc: 'Productos preparados y empaquetados para tu parrilla o tu cocina.',
      image: stockMarketMedia.showcase,
    },
    {
      icon: Truck,
      title: 'Pedidos Especiales',
      desc: 'Hacé tu pedido con anticipación y retiralo cuando quieras.',
      image: stockMarketMedia.specialOrders,
    },
  ]

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-torinos-black relative overflow-hidden">
        <img
          src={stockMarketMedia.hero}
          alt="Selección premium para Eat Market"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-torinos-gray-900/50 to-torinos-black" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.58)_42%,rgba(0,0,0,0.85)_100%)]" />
        <div className="absolute -right-48 top-0">
          <BullSilhouette className="w-[600px] h-[600px] text-white" opacity={0.03} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-torinos-amber/[0.03] to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
            <div className="text-center lg:text-left">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-torinos-amber text-xs tracking-[0.3em] uppercase"
              >
                Llevate Torinos a tu casa
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-[Bebas_Neue] text-6xl md:text-8xl tracking-wider mt-4 text-gradient"
              >
                Eat Market
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-torinos-gray-400 mt-4 text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Los mismos cortes que salen de nuestra parrilla, la misma calidad, el mismo criterio.
                Todo disponible para que lo lleves a tu casa.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="relative"
            >
              <div className="aspect-[16/10] overflow-hidden border border-white/10 shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
                <img src={stockMarketMedia.showcase} alt="Interior de Eat Market" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden md:block w-40 h-40 overflow-hidden border border-white/10 shadow-[0_18px_45px_rgba(0,0,0,0.32)] bg-torinos-black">
                <img src={stockMarketMedia.premiumCuts} alt="Cortes premium" className="h-full w-full object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-torinos-gray-900/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {marketFeatures.map((f, i) => (
              <SectionReveal key={f.title} delay={i * 0.1}>
                <div className="overflow-hidden border border-white/5 bg-torinos-black/40 hover:border-torinos-amber/20 transition-all duration-500">
                  <div className="h-52 overflow-hidden">
                    <img src={f.image} alt={f.title} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                  <div className="p-6 flex items-start gap-4">
                    <f.icon size={24} className="text-torinos-amber shrink-0 mt-1" />
                    <div>
                      <h3 className="text-white font-medium mb-1">{f.title}</h3>
                      <p className="text-torinos-gray-400 text-sm">{f.desc}</p>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 bg-torinos-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {eatMarketProducts.map((category, i) => (
              <SectionReveal key={category.category} delay={i * 0.15}>
                <div className="bg-torinos-gray-900/30 border border-white/5 p-8 h-full hover:border-torinos-amber/20 transition-all duration-500">
                  <h3 className="font-[Bebas_Neue] text-2xl tracking-wider text-white mb-8 flex items-center gap-3">
                    <div className="w-2 h-2 bg-torinos-amber" />
                    {category.category}
                  </h3>
                  <ul className="space-y-4">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between group"
                      >
                        <span className="text-torinos-gray-300 text-sm group-hover:text-white transition-colors">
                          {item.name}
                        </span>
                        <span className="text-torinos-gray-600 text-xs tracking-wider uppercase">
                          {item.weight}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24 bg-torinos-gray-900 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-torinos-amber/3 rounded-full blur-[100px]" />
        <SectionReveal className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-xl md:text-2xl text-white leading-relaxed font-light">
            Porque hacer las cosas bien también es{' '}
            <span className="text-torinos-amber">compartir cómo se hacen</span>.
            Del empaque al ritual — ahora el humo lo ponés vos.
          </p>
        </SectionReveal>
      </section>

      {/* CTA */}
      <section className="py-24 bg-torinos-black">
        <SectionReveal className="text-center px-6">
          <h2 className="font-[Bebas_Neue] text-4xl md:text-5xl tracking-wider text-gradient mb-6">
            ¿Querés hacer tu pedido?
          </h2>
          <p className="text-torinos-gray-400 max-w-xl mx-auto mb-10">
            Contactanos para armar tu pedido personalizado.
            Cortes, brochettes, empanadas y todo lo que necesitás para tu parrilla.
          </p>
          <Link
            to="/contacto"
            className="inline-flex items-center gap-3 bg-white text-black px-10 py-4 text-sm font-semibold tracking-wider uppercase hover:bg-torinos-amber transition-colors duration-300 group"
          >
            Contactar
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </SectionReveal>
      </section>
    </PageTransition>
  )
}
