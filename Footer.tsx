import { Link } from 'react-router-dom';
import { Wine, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2d1810] border-t border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] flex items-center justify-center bg-[#3d2317]">
                <Wine className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-3xl font-semibold text-gold-gradient">Merlot</span>
                <span className="font-accent text-xs text-[#D4AF37]/80 tracking-[0.25em] uppercase">Vinarija</span>
              </div>
            </Link>
            <p className="font-body text-sm text-[#F5E6C8]/70 leading-relaxed max-w-sm">
              Porodična vinarija posvećena stvaranju vina izuzetnog kvaliteta. Svaka boca nosi priču o našem vinogradu, strasti i predanosti.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="font-display text-xl text-[#D4AF37]">Brzi linkovi</h3>
            <ul className="space-y-3">
              {[
                { name: 'Početna', path: '/' },
                { name: 'O nama', path: '/o-nama' },
                { name: 'Kontakt', path: '/kontakt' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-sm text-[#F5E6C8]/70 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="font-display text-xl text-[#D4AF37]">Kontakt</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-[#F5E6C8]/70">
                <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Vinogradska 25, 11000 Beograd, Srbija</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#F5E6C8]/70">
                <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span>+381 11 123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-[#F5E6C8]/70">
                <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span>info@vinarijamerlot.rs</span>
              </li>
            </ul>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#2d1810] transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#2d1810] transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#D4AF37]/10 text-center">
          <p className="font-body text-xs text-[#F5E6C8]/50">
            © {new Date().getFullYear()} Vinarija Merlot. Sva prava zadržana.
          </p>
        </div>
      </div>
    </footer>
  );
}
