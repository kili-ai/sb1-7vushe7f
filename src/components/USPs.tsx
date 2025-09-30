import React from 'react';
import { motion } from 'framer-motion';
import { Clock, DollarSign, Users, TrendingUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { fadeInUp, scaleIn, staggerContainer } from '../utils/animations';

const USPs = () => {
  const { t } = useLanguage();

  const usps = [
    {
      icon: <Clock size={24} className="sm:w-8 sm:h-8" />,
      stat: '24/7',
      label: t('usps.items.availability.statLabel')
    },
    {
      icon: <DollarSign size={24} className="sm:w-8 sm:h-8" />,
      stat: '60%',
      label: t('usps.items.cost.statLabel')
    },
    {
      icon: <Users size={24} className="sm:w-8 sm:h-8" />,
      stat: '∞',
      label: t('usps.items.capacity.statLabel')
    },
    {
      icon: <TrendingUp size={24} className="sm:w-8 sm:h-8" />,
      stat: '3x',
      label: t('usps.items.conversion.statLabel')
    }
  ];

  return (
    <section className="py-12 sm:py-16 bg-jet relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Title and Description */}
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
            {t('usps.badge')}
          </motion.div>
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-linen mb-3 sm:mb-4"
            variants={fadeInUp}
          >
            {t('usps.title')}
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl lg:text-2xl text-linen/60 max-w-4xl mx-auto leading-relaxed"
            variants={fadeInUp}
          >
            {t('usps.description')}
          </motion.p>
        </motion.div>

        {/* USPs Grid */}
        <motion.div 
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {usps.map((usp, index) => (
            <motion.div
              key={index}
              className="group text-center"
              variants={fadeInUp}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
            >
              <div className="relative p-4 sm:p-6 rounded-xl border border-linen/10 bg-gradient-to-b from-linen/5 to-transparent backdrop-blur-sm hover-card">
                {/* Icon */}
                <div className="text-orange-primary mb-3 sm:mb-4 flex justify-center transform group-hover:scale-110 transition-transform duration-500">
                  {usp.icon}
                </div>

                {/* Big Number */}
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-linen mb-2 sm:mb-3">
                  {usp.stat}
                </div>

                {/* Small Label */}
                <div className="text-xs sm:text-sm text-linen/60 font-medium">
                  {usp.label}
                </div>

                {/* Hover glow effect */}
                <motion.div
                  className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                  animate={{
                    boxShadow: [
                      '0 0 15px rgba(252, 106, 10, 0.1)', 
                      '0 0 25px rgba(252, 106, 10, 0.2)', 
                      '0 0 15px rgba(252, 106, 10, 0.1)'
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default USPs;