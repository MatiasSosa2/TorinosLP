import { Link } from 'react-router-dom'
import { Instagram, MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-torinos-gray-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 group text-white">
              <img
                src="/logo.svg"
                alt="Torinos"
                className="w-14 h-12 shrink-0 object-contain"
              />
              <div className="flex flex-col items-start leading-none">
                <span className="font-[Bebas_Neue] text-3xl tracking-[0.15em] text-white">
                  TORINOS
                </span>
                <span className="text-[9px] tracking-[0.3em] text-torinos-gray-400 uppercase mt-0.5">
                  Bar de Carnes & Eat Market
                </span>
              </div>
            </Link>
            <div className="w-12 h-[2px] bg-torinos-amber mt-4" />
            <p className="text-torinos-gray-400 text-sm mt-6 leading-relaxed">
              La experiencia empieza en la brasa. Cada corte tiene su tiempo, su punto
              justo y su historia en la parrilla.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-[Bebas_Neue] text-lg tracking-wider text-white mb-6">
              Navegación
            </h4>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/menu', label: 'Menú' },
                { to: '/eat-market', label: 'Eat Market' },
                { to: '/nosotros', label: 'Nosotros' },
                { to: '/contacto', label: 'Contacto' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-torinos-gray-400 text-sm hover:text-white transition-colors duration-300 flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-[Bebas_Neue] text-lg tracking-wider text-white mb-6">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-torinos-amber mt-0.5 shrink-0" />
                <span className="text-torinos-gray-400 text-sm">
                  Gonnet, La Plata<br />Buenos Aires, Argentina
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-torinos-amber shrink-0" />
                <span className="text-torinos-gray-400 text-sm">+54 221 XXX-XXXX</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="text-torinos-amber mt-0.5 shrink-0" />
                <span className="text-torinos-gray-400 text-sm">
                  Mar a Dom: 20:00 - 01:00<br />
                  Eat Market: 10:00 - 20:00
                </span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-[Bebas_Neue] text-lg tracking-wider text-white mb-6">
              Seguinos
            </h4>
            <a
              href="https://www.instagram.com/torinoslp/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-torinos-gray-400 hover:text-white transition-colors duration-300 group"
            >
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:border-torinos-amber group-hover:bg-torinos-amber/10 transition-all duration-300">
                <Instagram size={18} />
              </div>
              <div>
                <span className="text-sm block">@torinoslp</span>
                <span className="text-xs text-torinos-gray-600">Instagram</span>
              </div>
            </a>
            <div className="mt-8">
              <Link
                to="/contacto"
                className="inline-block bg-white text-black px-8 py-3 text-xs font-semibold tracking-wider uppercase hover:bg-torinos-amber transition-colors duration-300"
              >
                Hacer una reserva
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-torinos-gray-600 text-xs tracking-wider">
            © 2026 TORINOS BAR DE CARNES & EAT MARKET. Todos los derechos reservados.
          </p>
          <p className="text-torinos-gray-600 text-xs tracking-wider">
            R.A — GONNET, LA PLATA
          </p>
        </div>
      </div>
    </footer>
  )
}
