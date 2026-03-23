import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Flame, UtensilsCrossed, Store, Star, ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'
import BullSilhouette from '../components/BullSilhouette'
import TorinosBull from '../components/TorinosBull'
import FireParticles from '../components/FireParticles'
import SmokeEffect from '../components/SmokeEffect'
import carnesImage from '../assets/carnes.png'
import cocinaImage from '../assets/cocina.png'
import eatMarketImage from '../assets/eatMarketing.png'
import carne2Image from '../assets/Carne2.jpg'
import carne3Image from '../assets/Carne3.jpg'
import carne4Image from '../assets/Carne4.jpg'

const stockMedia = {
  hero: 'https://images.pexels.com/photos/2491273/pexels-photo-2491273.jpeg?auto=compress&cs=tinysrgb&w=1800',
  parrilla: 'https://images.pexels.com/photos/13004116/pexels-photo-13004116.jpeg?auto=compress&cs=tinysrgb&w=1400',
  cocina: 'https://images.pexels.com/photos/2792186/pexels-photo-2792186.jpeg?auto=compress&cs=tinysrgb&w=1400',
  market: 'https://images.pexels.com/photos/8444107/pexels-photo-8444107.jpeg?auto=compress&cs=tinysrgb&w=1400',
  dessert: 'https://images.pexels.com/photos/33813614/pexels-photo-33813614.jpeg?auto=compress&cs=tinysrgb&w=1400',
  ritual: 'https://images.pexels.com/photos/13004116/pexels-photo-13004116.jpeg?auto=compress&cs=tinysrgb&w=1400',
}

const features = [
  {
    icon: Flame,
    title: 'Parrilla Premium',
    description: 'Cortes seleccionados cocinados a las brasas con quebracho. Cada pieza tiene su tiempo y su punto justo.',
    imageUrl: stockMedia.parrilla,
    imagePosition: 'center center',
    fallback: 'linear-gradient(135deg, #140b08 0%, #2a150e 55%, #120807 100%)',
  },
  {
    icon: UtensilsCrossed,
    title: 'Cocina de Autor',
    description: 'Platos que complementan la experiencia: pastas frescas, milanesas, ensaladas y más.',
    imageUrl: stockMedia.cocina,
    imagePosition: 'center center',
    fallback: 'linear-gradient(135deg, #17110d 0%, #2c2118 55%, #120d0a 100%)',
  },
  {
    icon: Store,
    title: 'Eat Market',
    description: 'Llevate la calidad Torinos a tu casa. Los mismos cortes de nuestra parrilla, listos para vos.',
    imageUrl: stockMedia.market,
    imagePosition: 'center center',
    fallback: 'linear-gradient(135deg, #0d100f 0%, #1a1e1b 55%, #0a0c0b 100%)',
  },
]

const menuHighlights = [
  { title: 'Entradas', count: '6 platos', desc: 'Provoleta, empanadas, rabas y papas rústicas' },
  { title: 'Achuras & Embutidos', count: '6 opciones', desc: 'Chorizo, molleja, chinchulines y más' },
  { title: 'Carne a las Brasas', count: '13 cortes', desc: 'Bife de chorizo, T-Bone, Tomahawk, Picaña' },
  { title: 'Cocina', count: '13 platos', desc: 'Pastas, bifes, wok y platos de autor' },
  { title: 'Kamado', count: '5 platos', desc: 'Ribs ahumadas, salmón y brochettes' },
  { title: 'Milanesas', count: '6 opciones', desc: 'De ojo de bife y suprema de pollo' },
  { title: 'Burgers & Rolls', count: '6 opciones', desc: 'Hamburguesas, lomito y wrap' },
  { title: 'Postres', count: '11 dulces', desc: 'Volcán, tiramisú, flan y más' },
]

const testimonials = [
  { text: 'La mejor parrilla de la zona. El bife de chorizo es increíble, y las ribs del Kamado son de otro planeta.', author: 'Martín R.', rating: 5 },
  { text: 'El ambiente, la atención y la calidad de la carne. Las milanesas de ojo de bife son enormes. Volvemos siempre.', author: 'Luciana G.', rating: 5 },
  { text: 'Pedimos la tabla de carnes para compartir y fue espectacular. El Tomahawk es una experiencia única.', author: 'Pablo D.', rating: 5 },
]

const meatGallery = [
  { src: stockMedia.ritual, alt: 'Corte premium a la parrilla', className: 'md:translate-y-6' },
  { src: carne2Image, alt: 'Medallones de carne con guarniciones', className: 'md:-translate-y-4' },
  { src: carne3Image, alt: 'Tomahawk servido en primer plano', className: 'md:translate-y-2' },
  { src: carne4Image, alt: 'Carne premium en mesa de Torinos', className: 'md:-translate-y-8' },
]

const signatureDishes = [
  { name: 'Tomahawk', desc: '1.2 Kg de bife ancho con costilla de asado', cat: 'Brasas', badge: 'Espectacular', image: carne3Image },
  { name: 'Ribs Ahumadas', desc: 'Barbacoa de porter y papa rellena', cat: 'Kamado', badge: 'Estrella', image: carne4Image },
  { name: 'Provotorinos', desc: 'Provoleta, rúcula, pesto de tomates secos y olivas negras', cat: 'Entradas', badge: 'Signature', image: cocinaImage },
  { name: 'T-Bone Steak', desc: '600 grs de bife de chorizo con hueso y lomo', cat: 'Brasas', badge: 'Premium', image: stockMedia.parrilla },
  { name: 'Volcán de Chocolate', desc: 'Con ganache blanca y helado de crema americana', cat: 'Postres', badge: 'Favorito', image: stockMedia.dessert },
  { name: 'Tabla de Carnes', desc: 'Mustang, asado banderita, picaña y bife de chorizo', cat: 'Brasas', badge: 'Para compartir', image: carne2Image },
]

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.1])
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150])

  return (
    <PageTransition>
      {/* Hero Section - Cinematic */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background layers */}
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <img
            src={stockMedia.hero}
            alt="Corte premium sobre la parrilla"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-torinos-black via-torinos-gray-900 to-torinos-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.03),transparent_30%),linear-gradient(90deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.3)_45%,rgba(0,0,0,0.75)_100%)]" />
          {/* Subtle warm glow from bottom - like fire */}
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-orange-950/20 to-transparent" />
        </motion.div>

        {/* Bull logo watermark */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="opacity-[0.045] translate-y-4 md:translate-y-8">
            <TorinosBull
              className="w-[980px] h-[560px] md:w-[1320px] md:h-[760px] lg:w-[1560px] lg:h-[900px]"
              color="white"
            />
          </div>
        </div>

        {/* Fire particles */}
        <FireParticles />
        
        {/* Smoke */}
        <SmokeEffect />

        {/* Grain texture */}
        <div className="absolute inset-0 opacity-[0.04] bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20256%20256%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cfilter%20id%3D%22noise%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.9%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22/%3E%3C/filter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23noise)%22/%3E%3C/svg%3E')]" />

        {/* Multiple radial glows */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-torinos-amber/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-orange-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-red-900/5 rounded-full blur-[100px]" />

        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          {/* Decorative top line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="w-24 h-[1px] bg-torinos-amber/40 mx-auto mb-8"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-6"
          >
            <span className="inline-block text-torinos-amber text-xs tracking-[0.5em] uppercase font-medium border border-torinos-amber/20 px-6 py-2.5 bg-torinos-amber/5 backdrop-blur-sm">
              Gonnet, La Plata
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-[Bebas_Neue] text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] leading-[0.85] tracking-wider mb-4"
          >
            <span className="text-gradient">TORINOS</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-torinos-amber/60" />
            <Flame size={16} className="text-torinos-amber" />
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-torinos-amber/60" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <span className="text-sm tracking-[0.3em] uppercase text-torinos-gray-300 font-light">
              Bar de Carnes & Eat Market
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-torinos-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 mt-8 leading-relaxed"
          >
            La experiencia empieza en la brasa. Cada corte tiene su tiempo,
            su punto justo y su historia en la parrilla.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/menu"
              className="group bg-white text-black px-10 py-4 text-sm font-semibold tracking-wider uppercase flex items-center gap-3 hover:bg-torinos-amber transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,168,83,0.3)]"
            >
              Ver Menú Completo
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contacto"
              className="border border-white/20 text-white px-10 py-4 text-sm font-semibold tracking-wider uppercase hover:border-torinos-amber/40 hover:bg-torinos-amber/5 transition-all duration-300"
            >
              Reservar Mesa
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-torinos-gray-600 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown size={16} className="text-torinos-amber/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* Atmospheric divider - Ember line */}
      <div className="relative h-px bg-gradient-to-r from-transparent via-torinos-amber/30 to-transparent">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-torinos-amber rounded-full shadow-[0_0_20px_rgba(212,168,83,0.5)]" />
      </div>

      {/* Features Section */}
      <section className="py-32 bg-torinos-black relative overflow-hidden">
        {/* Background bull decoration */}
        <div className="absolute -right-48 top-1/2 -translate-y-1/2">
          <BullSilhouette className="w-[600px] h-[600px] text-white" opacity={0.02} />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <SectionReveal>
            <div className="text-center mb-20">
              <span className="text-torinos-amber text-xs tracking-[0.3em] uppercase">
                La experiencia
              </span>
              <h2 className="font-[Bebas_Neue] text-5xl md:text-7xl tracking-wider mt-4 text-gradient">
                Tres Mundos, Un Solo Lugar
              </h2>
              <div className="w-16 h-[1px] bg-torinos-amber/30 mx-auto mt-6" />
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <SectionReveal key={feature.title} delay={i * 0.15}>
                <div className="group relative min-h-[420px] bg-torinos-gray-900/50 border border-white/5 overflow-hidden hover:border-torinos-amber/20 transition-all duration-700">
                  {/* Card background effect */}
                  <div
                    className="absolute inset-0"
                    style={{ background: feature.fallback }}
                  />
                  <img
                    src={feature.imageUrl}
                    alt={feature.title}
                    className="absolute inset-0 h-full w-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
                    style={{ objectPosition: feature.imagePosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-torinos-black via-torinos-black/60 to-torinos-black/10" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04)_0%,rgba(0,0,0,0.14)_35%,rgba(0,0,0,0.74)_100%)]" />
                  
                  {/* Hover glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-t from-torinos-amber/5 to-transparent" />

                  <div className="relative z-10 flex min-h-[420px] flex-col justify-end p-10 pt-32">
                    <feature.icon
                      size={36}
                      className="text-torinos-amber mb-6 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(212,168,83,0.4)] transition-all duration-500"
                    />
                    <h3 className="font-[Bebas_Neue] text-3xl tracking-wider mb-4 text-white">
                      {feature.title}
                    </h3>
                    <p className="text-torinos-gray-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cinematic Quote Section */}
      <section className="py-40 relative overflow-hidden">
        {/* Dark atmospheric background */}
        <div className="absolute inset-0 bg-gradient-to-b from-torinos-black via-torinos-gray-900 to-torinos-black" />
        
        {/* Warm accent lights */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-torinos-amber/3 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-orange-900/5 rounded-full blur-[100px]" />
        
        {/* Side decorative lines */}
        <div className="absolute top-0 left-8 w-[1px] h-full bg-gradient-to-b from-transparent via-torinos-amber/10 to-transparent" />
        <div className="absolute top-0 right-8 w-[1px] h-full bg-gradient-to-b from-transparent via-torinos-amber/10 to-transparent" />

        <SectionReveal className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-14 lg:gap-20 items-center">
            <div className="text-center lg:text-left">
              <div className="font-[Bebas_Neue] text-9xl text-torinos-amber/15 leading-none mb-4 lg:mb-2">
                "
              </div>
              <p className="text-2xl md:text-4xl text-white leading-relaxed font-light -mt-12 lg:-mt-10">
                Acá la carne no acompaña, <span className="text-torinos-amber font-normal">conduce</span>.
              </p>
              <p className="text-xl md:text-2xl text-torinos-gray-300 leading-relaxed mt-4 font-light max-w-2xl lg:max-w-none mx-auto lg:mx-0">
                Es la que marca el ritmo de la noche, la que ordena la mesa
                y la que hace que el primer corte sea casi un ritual.
              </p>
              <div className="flex items-center justify-center lg:justify-start gap-3 mt-10">
                <div className="w-8 h-[1px] bg-torinos-amber/40" />
                <Flame size={14} className="text-torinos-amber/60" />
                <div className="w-8 h-[1px] bg-torinos-amber/40" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-5">
              {meatGallery.map((item, index) => (
                <div
                  key={item.alt}
                  className={`group relative overflow-hidden border border-white/10 bg-torinos-black/40 shadow-[0_20px_50px_rgba(0,0,0,0.28)] ${item.className}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-[220px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[260px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 font-[Bebas_Neue] text-xs tracking-[0.2em] text-white/80">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Menu Highlights - Grid Visual */}
      <section className="py-32 bg-torinos-black relative">
        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-torinos-amber/[0.02] to-transparent" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
              <div>
                <span className="text-torinos-amber text-xs tracking-[0.3em] uppercase">
                  Nuestra carta
                </span>
                <h2 className="font-[Bebas_Neue] text-5xl md:text-7xl tracking-wider mt-4 text-gradient">
                  +70 Platos para Elegir
                </h2>
                <p className="text-torinos-gray-400 mt-4 max-w-lg">
                  12 categorías, desde las entradas hasta los postres.
                  Cada plato pensado para que la mesa sea una experiencia completa.
                </p>
              </div>
              <Link
                to="/menu"
                className="mt-6 md:mt-0 group inline-flex items-center gap-2 bg-white/5 border border-white/10 px-6 py-3 text-sm tracking-wider uppercase hover:border-torinos-amber/40 hover:bg-torinos-amber/5 transition-all"
              >
                Ver menú completo
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {menuHighlights.map((cat, i) => (
              <SectionReveal key={cat.title} delay={i * 0.08}>
                <Link
                  to="/menu"
                  className="group relative block bg-torinos-gray-900/30 border border-white/5 p-6 hover:border-torinos-amber/20 transition-all duration-500 h-full overflow-hidden"
                >
                  {/* Hover gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-torinos-amber/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="relative z-10">
                    <span className="text-torinos-amber/30 font-[Bebas_Neue] text-4xl block leading-none">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-[Bebas_Neue] text-xl tracking-wider mt-3 text-white group-hover:text-torinos-amber transition-colors">
                      {cat.title}
                    </h3>
                    <span className="text-torinos-amber text-xs tracking-wider mt-1 block">
                      {cat.count}
                    </span>
                    <p className="text-torinos-gray-400 text-xs mt-3 leading-relaxed line-clamp-2">
                      {cat.desc}
                    </p>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visual atmosphere strip - Horizontal divider with glow */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-torinos-gray-900" />
        {/* Multiple gradient strips to simulate ambient bar lighting */}
        <div className="absolute top-0 left-0 right-0 h-full">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-torinos-amber/[0.07] to-transparent" />
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-torinos-amber/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-torinos-amber/20 to-transparent" />
        </div>

        <SectionReveal className="relative z-10 text-center px-6">
          <p className="font-[Bebas_Neue] text-3xl md:text-5xl tracking-[0.15em] text-white/80">
            PARRILLA · COCINA · KAMADO · HORNO · EAT MARKET
          </p>
        </SectionReveal>
      </div>

      {/* Signature dishes showcase */}
      <section className="py-32 bg-torinos-black relative overflow-hidden">
        <div className="absolute -left-48 bottom-0">
          <BullSilhouette className="w-[500px] h-[500px] text-white" opacity={0.02} />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <SectionReveal>
            <div className="text-center mb-20">
              <span className="text-torinos-amber text-xs tracking-[0.3em] uppercase">
                Imperdibles
              </span>
              <h2 className="font-[Bebas_Neue] text-5xl md:text-6xl tracking-wider mt-4 text-gradient">
                Los Platos Estrella
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {signatureDishes.map((dish, i) => (
              <SectionReveal key={dish.name} delay={i * 0.1}>
                <div className="group relative bg-torinos-gray-900/30 border border-white/5 hover:border-torinos-amber/20 transition-all duration-500 overflow-hidden">
                  <div className="relative h-56 overflow-hidden border-b border-white/5">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 inline-block text-[10px] tracking-wider uppercase text-torinos-amber border border-torinos-amber/20 px-3 py-1 bg-torinos-black/40 backdrop-blur-sm">
                      {dish.badge}
                    </span>
                  </div>
                  <div className="p-8">
                  {/* Background number */}
                  <span className="absolute top-4 right-4 font-[Bebas_Neue] text-7xl text-white/[0.03] leading-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <h3 className="font-[Bebas_Neue] text-2xl tracking-wider text-white group-hover:text-torinos-amber transition-colors">
                    {dish.name}
                  </h3>
                  <p className="text-torinos-gray-400 text-sm mt-2 leading-relaxed">
                    {dish.desc}
                  </p>
                  <span className="text-torinos-gray-600 text-xs tracking-wider uppercase mt-4 block">
                    {dish.cat}
                  </span>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials with visual flair */}
      <section className="py-32 bg-torinos-gray-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-torinos-amber/[0.02] rounded-full blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <SectionReveal>
            <div className="text-center mb-20">
              <span className="text-torinos-amber text-xs tracking-[0.3em] uppercase">
                Opiniones
              </span>
              <h2 className="font-[Bebas_Neue] text-5xl md:text-6xl tracking-wider mt-4 text-gradient">
                Lo que Dicen de Nosotros
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <SectionReveal key={i} delay={i * 0.15}>
                <div className="bg-torinos-black/50 border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-all duration-500">
                  <div className="absolute top-4 right-4 font-[Bebas_Neue] text-6xl text-torinos-amber/5">"</div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={14} className="fill-torinos-amber text-torinos-amber" />
                    ))}
                  </div>
                  <p className="text-torinos-gray-300 text-sm leading-relaxed mb-6 italic relative z-10">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-torinos-amber/10 border border-torinos-amber/20 flex items-center justify-center">
                      <span className="text-torinos-amber text-xs font-bold">{t.author[0]}</span>
                    </div>
                    <span className="text-white text-sm font-medium">{t.author}</span>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Dramatic */}
      <section className="py-40 bg-torinos-black relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-torinos-amber/[0.04] to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-orange-900/10 rounded-full blur-[120px]" />
        </div>
        
        <FireParticles />

        <SectionReveal className="relative z-10 text-center px-6">
          <span className="text-torinos-amber text-xs tracking-[0.3em] uppercase mb-6 block">
            Tu mesa te espera
          </span>
          <h2 className="font-[Bebas_Neue] text-6xl md:text-8xl tracking-wider text-gradient mb-6">
            ¿Listo para<br />la Experiencia?
          </h2>
          <p className="text-torinos-gray-400 text-lg max-w-xl mx-auto mb-12">
            Reservá tu mesa y viví una noche en Torinos. El fuego, los cortes
            y el ambiente que no vas a encontrar en otro lugar.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contacto"
              className="group bg-white text-black px-12 py-4 text-sm font-semibold tracking-wider uppercase hover:bg-torinos-amber transition-all duration-300 hover:shadow-[0_0_60px_rgba(212,168,83,0.3)] flex items-center gap-3"
            >
              Reservar Ahora
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/eat-market"
              className="border border-white/20 text-white px-12 py-4 text-sm font-semibold tracking-wider uppercase hover:border-torinos-amber/40 hover:bg-torinos-amber/5 transition-all duration-300"
            >
              Conocé el Eat Market
            </Link>
          </div>
        </SectionReveal>
      </section>
    </PageTransition>
  )
}
