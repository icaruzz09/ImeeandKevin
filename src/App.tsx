/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MapPin, Mail, Calendar, Heart } from "lucide-react";

export default function App() {
  const swatches = [
    { color: "#8F9D8D", title: "Muted Eucalyptus" },
    { color: "#B88E75", title: "Antique Gold" },
    { color: "#A57C8A", title: "Dusty Rose" },
    { color: "#6A3B5C", title: "Deep Aubergine" },
    { color: "#7B7F7C", title: "Verdigris Moss" },
  ];

  return (
    <div className="min-h-screen selection:bg-gold/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-8 bg-bg-cream/80 backdrop-blur-sm">
        <div className="flex gap-4 md:gap-8 text-[10px] md:text-[11px] tracking-[3px] uppercase font-medium">
          <a href="#ceremony" className="text-gold hover:text-aubergine transition-colors">Ceremony</a>
          <a href="#reception" className="text-gold hover:text-aubergine transition-colors">Reception</a>
          <a href="#attire" className="text-gold hover:text-aubergine transition-colors">Attire</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="h-[85vh] flex flex-col justify-center items-center px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center"
        >
          <p className="tracking-[5px] font-light text-gold mb-2 text-sm md:text-base">WE'RE GETTING MARRIED</p>
          <h1 className="font-playfair text-5xl md:text-7xl lg:text-8xl text-aubergine my-4 font-normal leading-tight">
            Jan Imee & Jan Kevin
          </h1>
          <div className="font-playfair italic text-xl md:text-2xl text-dusty-rose mt-2">
            September 24, 2026
          </div>
        </motion.div>
      </header>

      {/* Story Section */}
      <section id="story" className="max-w-4xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <div className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-16 text-text-dark font-light">
            Hi everyone! We can’t wait to celebrate our next big adventure with our favorite people. Grab your dancing shoes and join us for a day full of love, greenery, and good company.
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 mt-10">
            {/* Church Section */}
            <motion.div
              id="ceremony"
              whileHover={{ y: -5 }}
              className="p-10 bg-white/40 border border-gold/20 flex flex-col items-center text-center"
            >
              <Heart className="w-6 h-6 text-gold mb-4" />
              <h3 className="font-playfair text-2xl md:text-3xl text-dusty-rose italic mb-4">The Ceremony</h3>
              <p className="text-sm md:text-base leading-relaxed mb-6">
                <strong className="block text-aubergine mb-1">4:00 PM</strong>
                San Jose Obrero Parish<br />
                Taytay, Rizal
              </p>
              <a
                href="https://share.google/m8QsIHRfdPsCjHKnB"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-medium tracking-[2px] text-gold border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-all flex items-center gap-2"
              >
                <MapPin className="w-3 h-3" /> VIEW ON MAP
              </a>
            </motion.div>

            {/* Reception Section */}
            <motion.div
              id="reception"
              whileHover={{ y: -5 }}
              className="p-10 bg-white/40 border border-gold/20 flex flex-col items-center text-center"
            >
              <Calendar className="w-6 h-6 text-gold mb-4" />
              <h3 className="font-playfair text-2xl md:text-3xl text-dusty-rose italic mb-4">The Reception</h3>
              <p className="text-sm md:text-base leading-relaxed mb-6">
                <strong className="block text-aubergine mb-1">To Follow</strong>
                L’Orchard Garden Events Place<br />
                Taytay, Rizal
              </p>
              <a
                href="https://maps.app.goo.gl/LiYtnodiHripXubm8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-medium tracking-[2px] text-gold border-b border-gold pb-1 hover:text-aubergine hover:border-aubergine transition-all flex items-center gap-2"
              >
                <MapPin className="w-3 h-3" /> VIEW ON MAP
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Attire Section */}
      <section id="attire" className="bg-white py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl text-aubergine mb-8 font-normal">Enchanted Garden Romance</h2>
            <p className="text-text-dark leading-relaxed mb-12 max-w-xl mx-auto">
              We’d love to see you in your best garden-chic look! We are leaning into earthy tones and soft florals inspired by our wedding palette.
            </p>

            <div className="flex justify-center gap-4 md:gap-6 mb-8">
              {swatches.map((swatch, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full shadow-sm cursor-help"
                  style={{ backgroundColor: swatch.color }}
                  title={swatch.title}
                />
              ))}
            </div>
            <p className="text-[11px] tracking-[2px] uppercase text-moss font-medium italic">
              Semi-Formal / Garden Attire
            </p>
          </motion.div>
        </div>
      </section>

      {/* Save the Date Section */}
      <section className="py-32 px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl text-aubergine mb-6 font-normal">Save the Date</h2>
          <p className="text-text-dark mb-10">Mark your calendars! We can't wait to celebrate with you on September 24, 2026.</p>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#6A3B5C" }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-eucalyptus text-white px-12 py-5 rounded-full text-xs md:text-sm tracking-[3px] font-medium transition-colors shadow-lg shadow-eucalyptus/20 uppercase"
          >
            <Calendar className="w-4 h-4" /> Add to Calendar
          </motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 text-center border-t border-gold/10">
        <div className="text-[10px] tracking-[4px] text-gold font-medium uppercase">
          IMEEANDKEVIN.COM &copy; 2026
        </div>
      </footer>
    </div>
  );
}
