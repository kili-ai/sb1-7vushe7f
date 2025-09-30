import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, ExternalLink } from 'lucide-react';
import SectionTransition from './ui/SectionTransition';
import { useLanguage } from '../contexts/LanguageContext';
import { fadeInUp, scaleIn, staggerContainer } from '../utils/animations';

const UseCases = () => {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: <CheckCircle size={16} className="sm:w-5 sm:h-5" />,
      text: t('useCases.benefits.availability')
    },
    {
      icon: <CheckCircle size={16} className="sm:w-5 sm:h-5" />,
      text: t('useCases.benefits.consistency')
    },
    {
      icon: <CheckCircle size={16} className="sm:w-5 sm:h-5" />,
      text: t('useCases.benefits.scalability')
    },
    {
      icon: <CheckCircle size={16} className="sm:w-5 sm:h-5" />,
      text: t('useCases.benefits.cost')
    }
  ];

  const handleVideoClick = () => {
    window.open('https://www.youtube.com/watch?v=3oZuZY2oYOU', '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="use-cases" className="py-12 sm:py-16 bg-jet-light relative">
      <SectionTransition from="jet-light" to="jet" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Video Demo Section */}
        <motion.div 
          className="max-w-4xl mx-auto mb-12 sm:mb-16"
          variants={fadeInUp}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div 
            className="text-center mb-8 sm:mb-12"
            variants={fadeInUp}
          >
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-linen mb-4 sm:mb-6">{t('useCases.videoTitle')}</h3>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-linen/60 leading-relaxed">{t('useCases.videoDescription')}</p>
          </motion.div>
          
          <motion.div 
            className="relative group cursor-pointer"
            variants={fadeInUp}
            onClick={handleVideoClick}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden border border-linen/10 bg-gradient-to-b from-linen/5 to-transparent backdrop-blur-sm hover-card">
              {/* Video Thumbnail */}
              <div 
                className="w-full h-full bg-cover bg-center relative"
                style={{
                  backgroundImage: `url('https://img.youtube.com/vi/3oZuZY2oYOU/maxresdefault.jpg')`
                }}
              >
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-orange-primary/90 rounded-full flex items-center justify-center group-hover:bg-orange-primary group-hover:scale-110 transition-all duration-300 shadow-2xl">
                    <Play size={24} className="sm:w-8 sm:h-8 text-white ml-1" fill="currentColor" />
                  </div>
                </div>

                {/* Video info overlay */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                  <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 sm:p-4">
                    <h4 className="text-white font-semibold mb-1 text-sm sm:text-base">AI Voice Agent Demo - Real Business Results</h4>
                    <p className="text-white/80 text-xs sm:text-sm flex items-center">
                      <ExternalLink size={12} className="sm:w-3.5 sm:h-3.5 mr-2" />
                      Click to watch on YouTube
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <motion.div 
              className="absolute -inset-4 bg-gradient-to-r from-orange-primary/20 via-orange-tertiary/20 to-orange-secondary/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ zIndex: -1 }}
            />
          </motion.div>
        </motion.div>

        {/* Benefits Section */}
        <motion.div 
          className="max-w-4xl mx-auto"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-xl sm:text-2xl lg:text-3xl font-bold text-linen text-center mb-6 sm:mb-8"
            variants={fadeInUp}
          >
            {t('useCases.benefitsTitle')}
          </motion.h3>
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
            variants={staggerContainer}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="flex items-center space-x-3 p-3 sm:p-4 rounded-lg border border-linen/10 bg-gradient-to-r from-linen/5 to-transparent"
                variants={fadeInUp}
              >
                <div className="text-orange-primary flex-shrink-0">
                  {benefit.icon}
                </div>
                <span className="text-sm sm:text-base text-linen/80 leading-relaxed">{benefit.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default UseCases;