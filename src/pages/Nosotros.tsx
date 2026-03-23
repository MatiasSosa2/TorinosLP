import { motion } from 'framer-motion'
import { Flame, Users, Award, Clock } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'
import BullSilhouette from '../components/BullSilhouette'
import SmokeEffect from '../components/SmokeEffect'
import cocinaImage from '../assets/cocina.png'
import eatMarketImage from '../assets/eatMarketing.png'
import carne4Image from '../assets/Carne4.jpg'

const storyMedia = {
  hero: 'https://images.pexels.com/photos/2566032/pexels-photo-2566032.jpeg?auto=compress&cs=tinysrgb&w=1800',
  ritual: 'https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg?auto=compress&cs=tinysrgb&w=1400',
  dining: 'https://images.pexels.com/photos/776538/pexels-photo-776538.jpeg?auto=compress&cs=tinysrgb&w=1400',
  market: 'https://images.pexels.com/photos/8444107/pexels-photo-8444107.jpeg?auto=compress&cs=tinysrgb&w=1400',
}

const values = [
  {
    icon: Flame,
    title: 'Fuego & Tradición',
    description: 'La parrilla es nuestro corazón. Cada corte se cocina sobre brasas de quebracho, respetando los tiempos y la técnica que la carne merece.',
  },
  {
    icon: Award,
    title: 'Calidad Sin Negociación',
    description: 'Seleccionamos cada ingrediente con criterio. Desde el corte hasta el pan, todo pasa por un estándar que no tiene atajos.',
  },
  {
    icon: Users,
    title: 'La Mesa como Punto de Encuentro',
    description: 'Torinos es más que un restaurante. Es donde se arman los mejores planes, donde las noches se estiran y las conversaciones fluyen.',
  },
  {
    icon: Clock,
    title: 'Cada Cosa a su Tiempo',
    description: 'Nada apurado. Nada librado al azar. Cada pieza tiene su momento, su temperatura y su historia sobre la brasa.',
  },
]

const timeline = [
  {
    year: 'El Origen',
    title: 'La Idea',
    description: 'Nace la visión de crear un espacio donde la carne sea protagonista absoluta, con un concepto que fusione parrilla, gastronomía y mercado.',
  },
  {
    year: 'La Brasa',
    title: 'Bar de Carnes',
    description: 'Se consolida la identidad: un bar de carnes con carácter propio, donde cada noche es una experiencia que se vive.',
  },
  {
    year: 'El Market',
    title: 'Eat Market',
    description: 'Nace el Eat Market: la misma calidad de la mesa, lista para llevar a tu casa. Cortes, embutidos y todo para tu parrilla.',
  },
  {
    year: 'Hoy',
    title: 'Cultura Torinos',
    description: 'Más que un lugar, una cultura. Torinos es el punto de encuentro de Gonnet, donde el fuego, la noche y los buenos momentos se cruzan.',
  },
]

export default function Nosotros() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-torinos-black relative overflow-hidden">
        <img
          src={storyMedia.hero}
          alt="Ambiente nocturno de restaurante"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-torinos-gray-900/50 to-torinos-black" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.56)_32%,rgba(0,0,0,0.88)_100%)]" />
        <div className="absolute -left-32 top-1/2 -translate-y-1/2">
          <BullSilhouette className="w-[600px] h-[600px] text-white" opacity={0.03} />
        </div>
        <SmokeEffect position="right" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-torinos-amber text-xs tracking-[0.3em] uppercase"
          >
            Nuestra historia
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-[Bebas_Neue] text-6xl md:text-8xl tracking-wider mt-4 text-gradient"
          >
            Nosotros
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-torinos-gray-400 mt-4 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            En Torinos hay secretos escondidos. Todo lo que llega a tu mesa
            empieza mucho antes… en la elección de cada ingrediente.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-torinos-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SectionReveal>
              <div className="space-y-6">
                <h2 className="font-[Bebas_Neue] text-4xl md:text-5xl tracking-wider text-white">
                  Donde la Carne<br />
                  <span className="text-torinos-amber">es Protagonista</span>
                </h2>
                <p className="text-torinos-gray-400 leading-relaxed">
                  Torinos nació con una idea clara: hacer de la carne una experiencia completa.
                  No es solo un corte en el plato — es la selección, la brasa, el punto exacto,
                  el ambiente y el momento que se genera alrededor de la mesa.
                </p>
                <p className="text-torinos-gray-400 leading-relaxed">
                  Cuando baja el sol y las luces se encienden, todo cambia. Las copas brillan
                  distinto, las conversaciones se estiran y cada detalle se vuelve protagonista.
                  Es el momento justo para disfrutar sin apuro, con carácter y con estilo.
                </p>
                <p className="text-torinos-gray-400 leading-relaxed">
                  El Eat Market extiende esa filosofía hasta tu casa: los mismos cortes,
                  el mismo criterio, listos para que el ritual de la parrilla sea tuyo también.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <div className="relative">
                <div className="grid grid-cols-2 gap-4 aspect-[4/5]">
                  <div className="overflow-hidden border border-white/5 bg-torinos-gray-900">
                    <img src={storyMedia.ritual} alt="Carne premium en Torinos" className="h-full w-full object-cover" />
                  </div>
                  <div className="grid grid-rows-2 gap-4">
                    <div className="overflow-hidden border border-white/5 bg-torinos-gray-900">
                      <img src={storyMedia.dining} alt="Plato de cocina de autor" className="h-full w-full object-cover" />
                    </div>
                    <div className="overflow-hidden border border-white/5 bg-torinos-gray-900 relative">
                      <img src={storyMedia.market} alt="Espacio Eat Market" className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                      <div className="absolute left-4 bottom-4">
                        <span className="font-[Bebas_Neue] text-2xl tracking-[0.15em] text-white block">
                          TORINOS
                        </span>
                        <span className="text-[10px] tracking-[0.3em] text-white/70 uppercase">
                          Bar de Carnes & Eat Market
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-full h-full border border-torinos-amber/20 -z-10" />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-torinos-gray-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-20">
              <span className="text-torinos-amber text-xs tracking-[0.3em] uppercase">
                Lo que nos define
              </span>
              <h2 className="font-[Bebas_Neue] text-5xl tracking-wider mt-4 text-gradient">
                Nuestros Valores
              </h2>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <SectionReveal key={v.title} delay={i * 0.1}>
                <div className="group bg-torinos-black/50 border border-white/5 p-8 hover:border-torinos-amber/20 transition-all duration-500">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 border border-torinos-amber/20 flex items-center justify-center shrink-0 group-hover:bg-torinos-amber/10 transition-colors duration-300">
                      <v.icon size={20} className="text-torinos-amber" />
                    </div>
                    <div>
                      <h3 className="font-[Bebas_Neue] text-xl tracking-wider text-white mb-2">
                        {v.title}
                      </h3>
                      <p className="text-torinos-gray-400 text-sm leading-relaxed">
                        {v.description}
                      </p>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-torinos-black">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-20">
              <span className="text-torinos-amber text-xs tracking-[0.3em] uppercase">
                El camino
              </span>
              <h2 className="font-[Bebas_Neue] text-5xl tracking-wider mt-4 text-gradient">
                Nuestra Evolución
              </h2>
            </div>
          </SectionReveal>

          <div className="relative">
            {/* Line */}
            <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-white/10" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <SectionReveal key={item.year} delay={i * 0.1}>
                  <div className="flex gap-8 relative">
                    {/* Dot */}
                    <div className="w-12 shrink-0 flex justify-center relative z-10">
                      <div className="w-3 h-3 bg-torinos-amber mt-2" />
                    </div>
                    <div>
                      <span className="text-torinos-amber text-xs tracking-[0.3em] uppercase font-medium">
                        {item.year}
                      </span>
                      <h3 className="font-[Bebas_Neue] text-2xl tracking-wider text-white mt-1">
                        {item.title}
                      </h3>
                      <p className="text-torinos-gray-400 text-sm leading-relaxed mt-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24 bg-torinos-gray-900 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-torinos-amber/3 rounded-full blur-[100px]" />
        <SectionReveal className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <div className="font-[Bebas_Neue] text-6xl text-torinos-amber/20 leading-none mb-4">
            "
          </div>
          <p className="text-xl md:text-2xl text-white leading-relaxed font-light">
            Noche en Torinos. El momento justo para disfrutar sin apuro,
            con carácter y con estilo.
          </p>
          <div className="w-12 h-[2px] bg-torinos-amber mx-auto mt-8" />
          <span className="text-torinos-gray-600 text-xs tracking-wider uppercase block mt-4">
            #CulturaTorinos
          </span>
        </SectionReveal>
      </section>
    </PageTransition>
  )
}
