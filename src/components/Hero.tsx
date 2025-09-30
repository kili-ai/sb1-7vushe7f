import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import HeroBackground from './HeroBackground';
import FloatingIcons from './ui/FloatingIcons';
import { useLanguage } from '../contexts/LanguageContext';
import { siteConfig } from '../config/site';
import { CALENDLY_URL } from '../config/constants';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex items-center bg-jet-dark text-linen relative overflow-hidden">
      <HeroBackground />
      <FloatingIcons />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16 sm:pt-20 lg:pt-32 pb-8 sm:pb-12">
        <motion.div 
          className="max-w-5xl text-center sm:text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          <motion.div 
            className="inline-flex items-center px-4 py-2 rounded-full border border-linen/10 text-sm sm:text-base mb-6 sm:mb-8 shine-effect bg-linen/5 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="w-2 h-2 bg-orange-primary rounded-full mr-2 animate-pulse"></span>
            {t('hero.badge')}
          </motion.div>
          
          <motion.h1 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-[0.9] sm:leading-tight mb-6 sm:mb-8 bg-gradient-to-br from-linen via-linen to-linen/80 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1.2 }}
          >
            {t('hero.tagline')}
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-linen/70 mb-8 sm:mb-12 max-w-4xl leading-relaxed sm:leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1.2 }}
          >
            {t('hero.description')}
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start justify-center sm:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.2 }}
          >
            <Button 
              href={CALENDLY_URL}
              variant="primary"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg sm:text-xl px-8 sm:px-10 py-4 sm:py-5 font-semibold shadow-2xl shadow-orange-primary/20 hover:shadow-orange-primary/30 transform hover:scale-105 transition-all duration-300"
            >
              {t('hero.cta')}
              <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={24} />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile-specific gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-jet-dark/20 pointer-events-none sm:hidden" />
    </div>
  );
}

export default Hero;