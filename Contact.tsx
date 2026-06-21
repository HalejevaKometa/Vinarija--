import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

const contactInfo = [
  {
    icon: MapPin,
    title: 'Adresa',
    lines: ['Vinogradska 25', '11000 Beograd, Srbija'],
  },
  {
    icon: Phone,
    title: 'Telefon',
    lines: ['+381 11 123 4567', '+381 63 123 4567'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['info@vinarijamerlot.rs', 'rezervacije@vinarijamerlot.rs'],
  },
  {
    icon: Clock,
    title: 'Radno vreme',
    lines: ['Pon - Pet: 10:00 - 18:00', 'Sub - Ned: 11:00 - 20:00'],
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 4000);
  };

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
            Budite u kontaktu
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-6 elegant-underline pb-6 drop-shadow-lg"
          >
            Kontakt
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-lg text-white/85 max-w-2xl mx-auto leading-relaxed"
          >
            Posetite nas, rezervišite degustaciju ili nas kontaktirajte. Radujemo se što ćemo upoznati ljubitelje dobrog vina.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 md:py-32 bg-[#FFF8E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div>
                <p className="font-accent text-[#D4AF37] tracking-[0.2em] uppercase text-sm mb-4">Informacije</p>
                <h2 className="font-display text-4xl md:text-5xl text-[#2d1810] leading-tight mb-6">
                  Dođite da <span className="text-gold-gradient italic">okusite</span> razliku
                </h2>
                <p className="font-body text-[#5a3a28]/85 leading-relaxed">
                  Bilo da želite da rezervišete degustaciju, organizujete događaj ili jednostavno saznate više o našim vinima, naš tim je tu da vam pomogne.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="glass-card p-6 rounded-xl shadow-lg"
                  >
                    <info.icon className="w-6 h-6 text-[#D4AF37] mb-4" />
                    <h3 className="font-display text-xl text-[#2d1810] mb-2">{info.title}</h3>
                    {info.lines.map((line) => (
                      <p key={line} className="font-body text-sm text-[#5a3a28]/80">{line}</p>
                    ))}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="glass-card p-8 md:p-10 rounded-2xl shadow-xl">
                <h3 className="font-display text-3xl text-[#2d1810] mb-2">Pošaljite poruku</h3>
                <p className="font-body text-sm text-[#5a3a28]/80 mb-8">
                  Popunite formular i odgovorićemo vam u najkraćem roku.
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle className="w-16 h-16 text-[#D4AF37] mx-auto mb-4" />
                    <h4 className="font-display text-2xl text-[#2d1810] mb-2">Hvala vam!</h4>
                    <p className="font-body text-[#5a3a28]/80">Vaša poruka je poslata. Očekujte naš odgovor uskoro.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block font-body text-sm text-[#5a3a28] mb-2">
                        Ime i prezime
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/60 border border-[#D4AF37]/40 rounded-lg text-[#3d2317] placeholder-[#5a3a28]/40 focus:outline-none focus:border-[#D4AF37] focus:bg-white/80 transition-colors"
                        placeholder="Vaše ime"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="email" className="block font-body text-sm text-[#5a3a28] mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white/60 border border-[#D4AF37]/40 rounded-lg text-[#3d2317] placeholder-[#5a3a28]/40 focus:outline-none focus:border-[#D4AF37] focus:bg-white/80 transition-colors"
                          placeholder="vas@email.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block font-body text-sm text-[#5a3a28] mb-2">
                          Telefon
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white/60 border border-[#D4AF37]/40 rounded-lg text-[#3d2317] placeholder-[#5a3a28]/40 focus:outline-none focus:border-[#D4AF37] focus:bg-white/80 transition-colors"
                          placeholder="+381 ..."
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block font-body text-sm text-[#5a3a28] mb-2">
                        Poruka
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-white/60 border border-[#D4AF37]/40 rounded-lg text-[#3d2317] placeholder-[#5a3a28]/40 focus:outline-none focus:border-[#D4AF37] focus:bg-white/80 transition-colors resize-none"
                        placeholder="Napišite nam poruku..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-primary w-full px-8 py-4 rounded-full font-body text-sm font-medium tracking-wider uppercase inline-flex items-center justify-center gap-2"
                    >
                      Pošaljite poruku
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder Section */}
      <section className="py-24 md:py-32 bg-[#F5E6C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <p className="font-accent text-[#D4AF37] tracking-[0.25em] uppercase text-sm mb-4">Lokacija</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#2d1810] elegant-underline pb-4">
              Gde nas možete pronaći
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden decorative-frame shadow-2xl shadow-[#3d2317]/10"
          >
            <img
              src="/vineyard-bg.jpg"
              alt="Lokacija vinarije Merlot"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#3d2317]/30 flex items-center justify-center">
              <div className="text-center glass-card-dark px-8 py-6 rounded-xl">
                <MapPin className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
                <p className="font-display text-2xl text-white">Vinarija Merlot</p>
                <p className="font-body text-sm text-[#F5E6C8]/80">Vinogradska 25, Beograd</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
