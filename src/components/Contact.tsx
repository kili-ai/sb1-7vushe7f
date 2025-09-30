import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Youtube, Facebook, Instagram, ArrowRight, Phone } from 'lucide-react';
import { siteConfig } from '../config/site';
import ContactBackground from './ContactBackground';
import Button from './ui/Button';
import { CALENDLY_URL } from '../config/constants';
import { useLanguage } from '../contexts/LanguageContext';
import { fadeInUp, scaleIn, staggerContainer } from '../utils/animations';

const Contact = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <section id="contact" className="py-12 sm:py-16 bg-jet-light relative overflow-hidden">
      <ContactBackground />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div 
          className="text-center mb-8 sm:mb-12"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-linen mb-4 sm:mb-6"
            variants={fadeInUp}
          >
            {t('contact.title')}
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl lg:text-2xl text-linen/60 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed"
            variants={fadeInUp}
          >
            {t('contact.description')}
          </motion.p>
          <motion.div variants={scaleIn}>
            <Button 
              href={CALENDLY_URL}
              variant="primary"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex text-base sm:text-lg"
            >
              {t('contact.form.submit')}
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
          </motion.div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-start mb-8 sm:mb-12 max-w-4xl mx-auto"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div 
            className="hover-card p-6 sm:p-8 rounded-2xl border border-linen/10"
            variants={fadeInUp}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-linen mb-4 sm:mb-6">Contact Info</h3>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center text-linen/60 hover:text-orange-primary transition-colors text-sm sm:text-base">
                <Mail className="mr-3 flex-shrink-0" size={18} />
                <a href={`mailto:${siteConfig.contact.email}`} className="break-all">{siteConfig.contact.email}</a>
              </div>
              <div className="flex items-center text-linen/60 hover:text-orange-primary transition-colors text-sm sm:text-base">
                <Phone className="mr-3 flex-shrink-0" size={18} />
                <a href="tel:+420734823952">+420 734 823 952</a>
              </div>
              <div className="flex items-center text-linen/60 text-sm sm:text-base">
                <MapPin className="mr-3 flex-shrink-0" size={18} />
                <span>{siteConfig.contact.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="hover-card p-6 sm:p-8 rounded-2xl border border-linen/10"
            variants={fadeInUp}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-linen mb-4">Follow Us</h3>
            <div className="flex space-x-3 sm:space-x-4">
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-3 rounded-full border border-linen/20 text-linen/60 hover:text-orange-primary hover:border-orange-primary hover:bg-orange-primary/10 transition-all duration-300 group"
              >
                <Youtube size={18} className="group-hover:scale-110 transition-transform" />
                <span className="sr-only">YouTube</span>
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-3 rounded-full border border-linen/20 text-linen/60 hover:text-orange-primary hover:border-orange-primary hover:bg-orange-primary/10 transition-all duration-300 group"
              >
                <Facebook size={18} className="group-hover:scale-110 transition-transform" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 sm:p-3 rounded-full border border-linen/20 text-linen/60 hover:text-orange-primary hover:border-orange-primary hover:bg-orange-primary/10 transition-all duration-300 group"
              >
                <Instagram size={18} className="group-hover:scale-110 transition-transform" />
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="text-center text-linen/40 text-xs sm:text-sm space-y-2 sm:space-y-4"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <p>© {currentYear} All rights reserved. Kili Ai</p>
          <p className="text-linen/30">Rediscovered vision, družstvo, Karviná | IČO: 21133387</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;