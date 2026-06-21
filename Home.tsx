import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Grape, Award, Wine, ChevronRight } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

const features = [
  {
    icon: Grape,
    title: 'Premium grožđe',
    desc: 'Pažljivo birani sortni grozdovi iz naših vinograda, gajeni u idealnim uslovima.',
  },
  {
    icon: Award,
    title: 'Nagrađivana vina',
    desc: 'Višestruko nagrađivana vina na domaćim i međunarodnim takmičenjima.',
  },
  {
    icon: Wine,
    title: 'Tradicija ukusa',
    desc: 'Decenijama iskustva pretočene u svaku bocu, sa poštovanjem prema prirodi.',
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-vineyard">
        <div className="absolute inset-0 bg-gradient-to-b from-[#3d2317]/40 via-[#3d2317]/25 to-[#FFF8E7]" />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-accent text-[#D4AF37] tracking-[0.3em] uppercase text-sm md:text-base mb-6 drop-shadow-md"
          >
            Porodična vinarija od 1985.
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold text-white mb-6 leading-tight drop-shadow-lg"
          >
            Vinarija <span className="text-gold-gradient italic">Merlot</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed drop-shadow-md"
          >
            Gde tradicija sreće savremenu vinogradarsku umetnost. Osetite duh vinograda u svakom gutljaju.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/o-nama" className="btn-primary px-8 py-4 rounded-full font-body text-sm font-medium tracking-wider uppercase inline-flex items-center justify-center gap-2">
              Upoznajte nas
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link to="/kontakt" className="btn-outline px-8 py-4 rounded-full font-body text-sm font-medium tracking-wider uppercase inline-flex items-center justify-center border-white text-white hover:bg-white hover:text-[#3d2317]">
              Posetite nas
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-[1px] h-16 bg-gradient-to-b from-[#D4AF37] to-transparent"
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 bg-[#FFF8E7] relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16 md:mb-20">
            <p className="font-accent text-[#D4AF37] tracking-[0.25em] uppercase text-sm mb-4">Zašto izabrati Merlot</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2d1810] elegant-underline pb-4">
              Simfonija ukusa
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="glass-card p-8 md:p-10 rounded-2xl text-center group hover:border-[#D4AF37]/60 transition-all duration-300 shadow-xl shadow-[#3d2317]/5"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center group-hover:bg-[#D4AF37]/25 transition-colors">
                  <feature.icon className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="font-display text-2xl text-[#2d1810] mb-4">{feature.title}</h3>
                <p className="font-body text-sm text-[#5a3a28]/80 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 md:py-32 bg-[#F5E6C8] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#D4AF37] rounded-full blur-[150px]" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#722F37] rounded-full blur-[150px]" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-accent text-3xl md:text-5xl text-[#2d1810] italic leading-relaxed mb-8">
              „Vino je poezija u boci — a mi smo pesnici koji je stvaraju sa ljubavlju i strpljenjem."
            </p>
            <div className="w-20 h-[1px] bg-[#D4AF37] mx-auto mb-6" />
            <p className="font-body text-sm text-[#5a3a28] tracking-[0.2em] uppercase">Vinarija Merlot</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-vineyard relative">
        <div className="absolute inset-0 bg-[#3d2317]/50" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div {...fadeInUp}>
            <p className="font-accent text-[#D4AF37] tracking-[0.25em] uppercase text-sm mb-4">Događaji & Degustacije</p>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-6 drop-shadow-md">
              Rezervišite svoju degustaciju
            </h2>
            <p className="font-body text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed">
              Doživite magiju našeg vinograda uz vođenu degustaciju najfinijih vina. Savršeno za romantične trenutke, porodična okupljanja ili poslovne događaje.
            </p>
            <Link
              to="/kontakt"
              className="btn-primary px-10 py-4 rounded-full font-body text-sm font-medium tracking-wider uppercase inline-flex items-center gap-2"
            >
              Kontaktirajte nas
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
