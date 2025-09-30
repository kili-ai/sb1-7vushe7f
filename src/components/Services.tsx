import React from 'react';
import { CalendarClock, Building2, Stethoscope, UtensilsCrossed, Phone, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import AnimatedServiceCard from './ui/AnimatedServiceCard';
import SectionTransition from './ui/SectionTransition';
import { useLanguage } from '../contexts/LanguageContext';
import { fadeInUp, scaleIn, staggerContainer } from '../utils/animations';

const iconMap = {
  UtensilsCrossed,
  Stethoscope,
  Building2,
  CalendarClock,
  Phone,
  MessageSquare,
};

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      titleKey: 'services.items.restaurants.title',
      descriptionKey: 'services.items.restaurants.description',
      icon: 'UtensilsCrossed'
    },
    {
      titleKey: 'services.items.medical.title',
      descriptionKey: 'services.items.medical.description',
      icon: 'Stethoscope'
    },
    {
      titleKey: 'services.items.realestate.title',
      descriptionKey: 'services.items.realestate.description',
      icon: 'Building2'
    },
    {
      titleKey: 'services.items.appointments.title',
      descriptionKey: 'services.items.appointments.description',
      icon: 'CalendarClock'
    },
    {
      titleKey: 'services.items.inbound.title',
      descriptionKey: 'services.items.inbound.description',
      icon: 'Phone'
    },
    {
      titleKey: 'services.items.outbound.title',
      descriptionKey: 'services.items.outbound.description',
      icon: 'MessageSquare'
    }
  ];

  return (
    <section id="services" className="py-12 sm:py-16 bg-jet relative">
      <SectionTransition from="jet" to="jet-light" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div 
          className="text-center mb-8 sm:mb-12"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div 
            className="inline-flex items-center px-3 py-1 rounded-full border border-linen/20 text-linen text-xs sm:text-sm mb-4 sm:mb-6 shine-effect"
            variants={scaleIn}
          >
            <span className="w-2 h-2 bg-orange-primary rounded-full mr-2"></span>
            {t('services.badge')}
          </motion.div>
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-linen mb-3 sm:mb-4"
            variants={fadeInUp}
          >
            {t('services.title')}
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl lg:text-2xl text-linen/60 max-w-3xl mx-auto leading-relaxed"
            variants={fadeInUp}
          >
            {t('services.description')}
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 xl:gap-8 auto-rows-fr"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap];
            return (
              <AnimatedServiceCard key={index} index={index}>
                <div className="text-orange-primary mb-3 sm:mb-4 lg:mb-6">
                  <IconComponent size={24} className="sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-sm sm:text-base lg:text-lg xl:text-xl font-bold text-linen mb-2 sm:mb-3 lg:mb-4 leading-tight">
                  {t(service.titleKey)}
                </h3>
                <p className="text-xs sm:text-sm lg:text-base text-linen/60 leading-relaxed">
                  {t(service.descriptionKey)}
                </p>
              </AnimatedServiceCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;