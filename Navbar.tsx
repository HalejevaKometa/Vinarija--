import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Wine } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Početna', path: '/' },
  { name: 'O nama', path: '/o-nama' },
  { name: 'Kontakt', path: '/kontakt' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#FFF8E7]/95 backdrop-blur-md shadow-lg shadow-[#3d2317]/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#D4AF37] flex items-center justify-center bg-[#FFF8E7]/90 group-hover:bg-[#D4AF37]/10 transition-colors shadow-md">
              <Wine className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl md:text-3xl font-semibold text-gold-gradient tracking-wide drop-shadow-sm">
                Merlot
              </span>
              <span className="font-accent text-[10px] md:text-xs text-[#5a3a28] tracking-[0.25em] uppercase">
                Vinarija
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-accent text-lg tracking-wide relative group transition-colors ${
                  location.pathname === link.path ? 'text-[#D4AF37]' : 'text-[#3d2317]/90 hover:text-[#D4AF37]'
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-[1px] bg-[#D4AF37] transition-all duration-300 ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-[#D4AF37] border border-[#D4AF37]/40 rounded-lg hover:bg-[#D4AF37]/10 transition-colors"
            aria-label="Meni"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#FFF8E7]/98 backdrop-blur-md border-t border-[#D4AF37]/20"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block font-accent text-xl tracking-wide py-2 border-b border-[#D4AF37]/10 ${
                    location.pathname === link.path ? 'text-[#D4AF37]' : 'text-[#3d2317]/90'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
