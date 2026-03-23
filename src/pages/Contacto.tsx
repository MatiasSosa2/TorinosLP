import { useState, FormEvent } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Clock, Instagram, Mail, Send, CheckCircle, Flame } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'
import BullSilhouette from '../components/BullSilhouette'

const WHATSAPP_NUMBER = '542216323333'
const GOOGLE_MAPS_EMBED_URL = 'https://www.google.com/maps?q=Torinos+Bar+de+Carnes+Gonnet+La+Plata&z=15&output=embed'
const GOOGLE_MAPS_DIRECTIONS_URL = 'https://www.google.com/maps/search/?api=1&query=Torinos+Bar+de+Carnes+Gonnet+La+Plata'

const formatPreferredDate = (date: string) => {
  if (!date) return 'No indicada'

  const parsedDate = new Date(`${date}T00:00:00`)

  if (Number.isNaN(parsedDate.getTime())) {
    return date
  }

  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(parsedDate)
}

const buildWhatsAppMessage = (formData: {
  nombre: string
  email: string
  telefono: string
  personas: string
  fecha: string
  mensaje: string
}) => {
  const lines = [
    'Hola Torinos, quiero hacer una consulta/reserva.',
    '',
    `Nombre: ${formData.nombre}`,
    `Email: ${formData.email}`,
    `Telefono: ${formData.telefono || 'No indicado'}`,
    `Personas: ${formData.personas || 'No indicado'}`,
    `Fecha preferida: ${formatPreferredDate(formData.fecha)}`,
    `Mensaje: ${formData.mensaje || 'Sin mensaje adicional'}`,
  ]

  return lines.join('\n')
}

export default function Contacto() {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    personas: '',
    fecha: '',
    mensaje: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const message = buildWhatsAppMessage(formData)
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-torinos-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-torinos-gray-900/50 to-torinos-black" />
        <div className="absolute -left-32 bottom-0">
          <BullSilhouette className="w-[400px] h-[400px] text-white" opacity={0.02} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-torinos-amber text-xs tracking-[0.3em] uppercase"
          >
            Vení a conocernos
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-[Bebas_Neue] text-6xl md:text-8xl tracking-wider mt-4 text-gradient"
          >
            Contacto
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
            className="text-torinos-gray-400 mt-4 text-lg max-w-xl mx-auto"
          >
            Reservá tu mesa, hacé tu pedido o simplemente escribinos.
          </motion.p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-24 bg-torinos-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <SectionReveal>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-torinos-gray-900/50 border border-torinos-amber/20 p-12 text-center"
                >
                  <CheckCircle size={48} className="text-torinos-amber mx-auto mb-6" />
                  <h3 className="font-[Bebas_Neue] text-3xl tracking-wider text-white mb-4">
                    ¡Mensaje Enviado!
                  </h3>
                  <p className="text-torinos-gray-400">
                    Abrimos WhatsApp con tu mensaje cargado para que lo envíes directamente.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({ nombre: '', email: '', telefono: '', personas: '', fecha: '', mensaje: '' })
                    }}
                    className="mt-6 text-torinos-amber text-sm tracking-wider uppercase hover:text-white transition-colors"
                  >
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <div>
                  <h2 className="font-[Bebas_Neue] text-3xl tracking-wider text-white mb-2">
                    Reservá tu Mesa
                  </h2>
                  <p className="text-torinos-gray-400 text-sm mb-8">
                    Completá el formulario y abrimos WhatsApp con todos tus datos listos para enviar.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-torinos-gray-400 text-xs tracking-wider uppercase mb-2">
                          Nombre *
                        </label>
                        <input
                          type="text"
                          name="nombre"
                          required
                          value={formData.nombre}
                          onChange={handleChange}
                          className="w-full bg-torinos-gray-900/50 border border-white/10 text-white px-4 py-3 text-sm focus:border-torinos-amber focus:outline-none transition-colors"
                          placeholder="Tu nombre"
                        />
                      </div>
                      <div>
                        <label className="block text-torinos-gray-400 text-xs tracking-wider uppercase mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-torinos-gray-900/50 border border-white/10 text-white px-4 py-3 text-sm focus:border-torinos-amber focus:outline-none transition-colors"
                          placeholder="tu@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-torinos-gray-400 text-xs tracking-wider uppercase mb-2">
                          Teléfono
                        </label>
                        <input
                          type="tel"
                          name="telefono"
                          value={formData.telefono}
                          onChange={handleChange}
                          className="w-full bg-torinos-gray-900/50 border border-white/10 text-white px-4 py-3 text-sm focus:border-torinos-amber focus:outline-none transition-colors"
                          placeholder="221 632-3333"
                        />
                      </div>
                      <div>
                        <label className="block text-torinos-gray-400 text-xs tracking-wider uppercase mb-2">
                          Personas
                        </label>
                        <select
                          name="personas"
                          value={formData.personas}
                          onChange={handleChange}
                          className="w-full bg-torinos-gray-900/50 border border-white/10 text-white px-4 py-3 text-sm focus:border-torinos-amber focus:outline-none transition-colors appearance-none"
                        >
                          <option value="">Seleccionar</option>
                          <option value="1-2">1-2 personas</option>
                          <option value="3-4">3-4 personas</option>
                          <option value="5-6">5-6 personas</option>
                          <option value="7-8">7-8 personas</option>
                          <option value="9+">9+ personas</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-torinos-gray-400 text-xs tracking-wider uppercase mb-2">
                        Fecha preferida
                      </label>
                      <input
                        type="date"
                        name="fecha"
                        value={formData.fecha}
                        onChange={handleChange}
                        className="w-full bg-torinos-gray-900/50 border border-white/10 text-white px-4 py-3 text-sm focus:border-torinos-amber focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-torinos-gray-400 text-xs tracking-wider uppercase mb-2">
                        Mensaje
                      </label>
                      <textarea
                        name="mensaje"
                        rows={4}
                        value={formData.mensaje}
                        onChange={handleChange}
                        className="w-full bg-torinos-gray-900/50 border border-white/10 text-white px-4 py-3 text-sm focus:border-torinos-amber focus:outline-none transition-colors resize-none"
                        placeholder="Contanos qué necesitás..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-white text-black py-4 text-sm font-semibold tracking-wider uppercase hover:bg-torinos-amber transition-colors duration-300 flex items-center justify-center gap-3"
                    >
                      Enviar por WhatsApp
                      <Send size={16} />
                    </button>
                  </form>
                </div>
              )}
            </SectionReveal>

            {/* Info */}
            <SectionReveal delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h2 className="font-[Bebas_Neue] text-3xl tracking-wider text-white mb-8">
                    Información
                  </h2>
                  <div className="space-y-6">
                    <div className="group flex items-start gap-4 bg-torinos-gray-900/30 border border-white/5 p-6 hover:border-torinos-amber/20 transition-all duration-500">
                      <div className="w-10 h-10 border border-torinos-amber/20 flex items-center justify-center shrink-0 group-hover:bg-torinos-amber/10 transition-colors">
                        <MapPin size={18} className="text-torinos-amber" />
                      </div>
                      <div>
                        <h4 className="text-white text-sm font-medium mb-1">Ubicación</h4>
                        <p className="text-torinos-gray-400 text-sm">
                          Gonnet, La Plata<br />
                          Buenos Aires, Argentina
                        </p>
                      </div>
                    </div>

                    <div className="group flex items-start gap-4 bg-torinos-gray-900/30 border border-white/5 p-6 hover:border-torinos-amber/20 transition-all duration-500">
                      <div className="w-10 h-10 border border-torinos-amber/20 flex items-center justify-center shrink-0 group-hover:bg-torinos-amber/10 transition-colors">
                        <Phone size={18} className="text-torinos-amber" />
                      </div>
                      <div>
                        <h4 className="text-white text-sm font-medium mb-1">Teléfono</h4>
                        <p className="text-torinos-gray-400 text-sm">221 632-3333</p>
                        <p className="text-torinos-gray-600 text-xs mt-1 uppercase tracking-wider">WhatsApp</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.05fr_0.95fr] xl:items-stretch">
                      <div className="relative overflow-hidden border border-white/10 bg-torinos-gray-900 shadow-[0_24px_70px_rgba(0,0,0,0.35)] min-h-[420px] xl:min-h-0">
                        <div className="relative h-full min-h-[420px] overflow-hidden">
                          <iframe
                            title="Ubicación de Torinos en Google Maps"
                            src={GOOGLE_MAPS_EMBED_URL}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 h-full w-full scale-[1.02] border-0 [filter:grayscale(1)_invert(0.92)_contrast(1.15)_brightness(0.55)_hue-rotate(180deg)_saturate(0.35)]"
                            allowFullScreen
                          />
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_28%),linear-gradient(180deg,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.2)_40%,rgba(0,0,0,0.72)_100%)] pointer-events-none" />
                          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                            <div>
                              <span className="text-[10px] tracking-[0.3em] uppercase text-white/60">
                                Gonnet, La Plata
                              </span>
                              <p className="mt-2 max-w-sm text-sm text-white/85">
                                Mapa con tratamiento visual dark para mantener el tono del sitio.
                              </p>
                            </div>
                            <a
                              href={GOOGLE_MAPS_DIRECTIONS_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 border border-white/15 bg-white/5 px-4 py-3 text-[10px] tracking-[0.25em] uppercase text-white transition-all hover:border-torinos-amber/40 hover:bg-torinos-amber/10 hover:text-torinos-amber"
                            >
                              Abrir mapa
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="group flex items-start gap-4 bg-torinos-gray-900/30 border border-white/5 p-6 hover:border-torinos-amber/20 transition-all duration-500 h-full">
                          <div className="w-10 h-10 border border-torinos-amber/20 flex items-center justify-center shrink-0 group-hover:bg-torinos-amber/10 transition-colors">
                            <Clock size={18} className="text-torinos-amber" />
                          </div>
                          <div>
                            <h4 className="text-white text-sm font-medium mb-1">Horarios</h4>
                            <p className="text-torinos-gray-400 text-sm">
                              Restaurante: Mar a Dom, 20:00 - 01:00<br />
                              Eat Market: Lun a Sáb, 10:00 - 20:00
                            </p>
                          </div>
                        </div>

                        <div className="group flex items-start gap-4 bg-torinos-gray-900/30 border border-white/5 p-6 hover:border-torinos-amber/20 transition-all duration-500 h-full">
                          <div className="w-10 h-10 border border-torinos-amber/20 flex items-center justify-center shrink-0 group-hover:bg-torinos-amber/10 transition-colors">
                            <Mail size={18} className="text-torinos-amber" />
                          </div>
                          <div>
                            <h4 className="text-white text-sm font-medium mb-1">Email</h4>
                            <p className="text-torinos-gray-400 text-sm">info@torinos.com.ar</p>
                          </div>
                        </div>

                        <div className="bg-torinos-gray-900/30 border border-white/5 p-6 h-full">
                          <h4 className="text-white text-sm font-medium mb-4">Seguinos en Instagram</h4>
                          <a
                            href="https://www.instagram.com/torinoslp/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-4 text-torinos-gray-400 hover:text-white transition-colors group"
                          >
                            <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-torinos-amber group-hover:bg-torinos-amber/10 transition-all duration-300">
                              <Instagram size={22} />
                            </div>
                            <div>
                              <span className="text-white text-sm block">@torinoslp</span>
                              <span className="text-torinos-gray-600 text-xs">#CulturaTorinos</span>
                            </div>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
