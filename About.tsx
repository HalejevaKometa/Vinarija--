import { motion } from 'framer-motion';
import { Award, Users, Leaf, Clock } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

const values = [
  {
    icon: Leaf,
    title: 'Održivost',
    desc: 'Negujemo zemlju koja nas hrani. Naši vinogradi rastu u harmoniji sa prirodom, bez kompromisa u kvalitetu.',
  },
  {
    icon: Clock,
    title: 'Strpljenje',
    desc: 'Pravo vino ne žuri. Svaka faza proizvodnje podleže vremenu — od berbe do zrenja u hrastovim buradima.',
  },
  {
    icon: Users,
    title: 'Porodica',
    desc: 'Merlot je porodična priča koja se prenosi s kolena na koleno, obogaćena ljubavlju prema vinu i zemlji.',
  },
  {
    icon: Award,
    title: 'Kvalitet',
    desc: 'Posvećeni smo vrhunskom kvalitetu u svakom detalju — od prvog grozda do poslednjeg gutljaja.',
  },
];

const timeline = [
  { year: '1985', title: 'Počeci', desc: 'Osnovani su prvi zasadi vinograda Merlot, sa svega 2 hektara zemlje i velikim snom.' },
  { year: '1998', title: 'Prva berba', desc: 'Prva komercijalna berba donela je priznanje lokalnim ljubiteljima vina.' },
  { year: '2010', title: 'Nagrade', desc: 'Naša vina osvajaju prve međunarodne medalje na takmičenjima u Italiji i Francuskoj.' },
  { year: '2024', title: 'Savršenstvo', desc: 'Danas Merlot neguje preko 40 hektara vinograda i izvozi u više od 15 zemalja.' },
];

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* Hero Header */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-vineyard">
        <div className="absolute inset-0 bg-gradient-to-b from-[#3d2317]/45 via-[#3d2317]/30 to-[#FFF8E7]" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-accent text-[#D4AF37] tracking-[0.3em] uppercase text-sm mb-6 drop-shadow-md"
          >
            Naša priča
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-6 elegant-underline pb-6 drop-shadow-lg"
          >
            O nama
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-lg text-white/85 max-w-2xl mx-auto leading-relaxed"
          >
            Decenije strasti, predanosti i poštovanja prema zemlji srodile su se u vinariji koju danas poznajete.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 md:py-32 bg-[#FFF8E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <p className="font-accent text-[#D4AF37] tracking-[0.2em] uppercase text-sm">Brend sa dušom</p>
              <h2 className="font-display text-4xl md:text-5xl text-[#2d1810] leading-tight">
                Tradicija koja <span className="text-gold-gradient italic">dahće</span> u svakoj boci
              </h2>
              <p className="font-body text-[#5a3a28]/85 leading-relaxed">
                Vinarija Merlot rođena je iz ljubavi prema zemlji i umetnosti vinogradarstva. Naša porodica već skoro četiri decenije neguje vinograde na padinama koje pružaju savršene uslove za uzgoj najkvalitetnijih sorti grožđa.
              </p>
              <p className="font-body text-[#5a3a28]/85 leading-relaxed">
                Svaka boca vina Merlot nosi u sebi miris našeg vinograda, zvuk vetra među lozama i sunce koje ih greje. Kombinujemo tradicionalne metode sa savremenom tehnologijom, kako bismo stvorili vina koja ostavljaju nezaboravan utisak.
              </p>
              <p className="font-body text-[#5a3a28]/85 leading-relaxed">
                Verujemo da je pravo vino više od pića — to je priča, trenutak i emocija. Zato svaku berbu dočekujemo sa radošću, a svaku bocu punimo sa ponosom.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden decorative-frame shadow-2xl shadow-[#3d2317]/15">
                <img
                  src="/vineyard-bg.jpg"
                  alt="Vinarija Merlot vinograd"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 glass-card p-6 rounded-xl max-w-xs hidden md:block shadow-xl">
                <p className="font-display text-3xl text-[#D4AF37]">40+</p>
                <p className="font-body text-sm text-[#5a3a28]/80">hektara negovanih vinograda</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-32 bg-[#F5E6C8] relative">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37] rounded-full blur-[180px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div {...fadeInUp} className="text-center mb-16 md:mb-20">
            <p className="font-accent text-[#D4AF37] tracking-[0.25em] uppercase text-sm mb-4">Naše vrednosti</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2d1810] elegant-underline pb-4">
              Što nas čini posebnim
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="glass-card p-8 rounded-2xl flex gap-6 group hover:border-[#D4AF37]/60 transition-all duration-300 shadow-lg shadow-[#3d2317]/5"
              >
                <div className="w-14 h-14 shrink-0 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center group-hover:bg-[#D4AF37]/25 transition-colors">
                  <value.icon className="w-6 h-6 text-[#D4AF37]" />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-[#2d1810] mb-2">{value.title}</h3>
                  <p className="font-body text-sm text-[#5a3a28]/80 leading-relaxed">{value.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 md:py-32 bg-[#FFF8E7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-16 md:mb-20">
            <p className="font-accent text-[#D4AF37] tracking-[0.25em] uppercase text-sm mb-4">Naš put</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2d1810] elegant-underline pb-4">
              Vremenska linija
            </h2>
          </motion.div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative pl-8 md:pl-0"
              >
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4AF37]/50 to-transparent" />
                <div className={`md:flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8`}>
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <span className="font-display text-4xl md:text-5xl text-gold-gradient">{item.year}</span>
                  </div>
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-[#D4AF37] border-4 border-[#FFF8E7]" />
                  <div className={`md:w-1/2 glass-card p-6 md:p-8 rounded-xl ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'} shadow-lg`}>
                    <h3 className="font-display text-2xl text-[#2d1810] mb-2">{item.title}</h3>
                    <p className="font-body text-sm text-[#5a3a28]/80 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
