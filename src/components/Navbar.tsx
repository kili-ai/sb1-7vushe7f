import React from 'react';
import { Menu, X } from 'lucide-react';
import { useSmoothScroll } from '../hooks/useSmoothScroll';
import Logo from './ui/Logo';
import Button from './ui/Button';
import LanguageSwitcher from './ui/LanguageSwitcher';
import { useLanguage } from '../contexts/LanguageContext';
import { CALENDLY_URL } from '../config/constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const scrollToSection = useSmoothScroll();
  const { t } = useLanguage();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    scrollToSection(sectionId, {
      offset: 80,
      duration: 800,
    });
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 px-3 sm:px-4 lg:px-8 pt-3 sm:pt-4">
      <div className="max-w-7xl mx-auto relative">
        <div className="absolute inset-0 bg-[#292929]/40 backdrop-blur-[6px] rounded-xl sm:rounded-2xl"></div>
        <div className="relative px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex-shrink-0">
              <Logo />
            </div>
            
            <div className="hidden md:flex md:items-center md:space-x-6 lg:space-x-8">
              <a 
                href="#services" 
                onClick={(e) => handleNavClick(e, 'services')}
                className="text-[#F5ECE4]/80 hover:text-[#FC6A0A] transition-colors text-sm lg:text-base"
              >
                {t('nav.services')}
              </a>
              <a 
                href="#process" 
                onClick={(e) => handleNavClick(e, 'process')}
                className="text-[#F5ECE4]/80 hover:text-[#FC6A0A] transition-colors text-sm lg:text-base"
              >
                {t('nav.process')}
              </a>
              <a 
                href="#contact" 
                onClick={(e) => handleNavClick(e, 'contact')}
                className="text-[#F5ECE4]/80 hover:text-[#FC6A0A] transition-colors text-sm lg:text-base"
              >
                {t('nav.contact')}
              </a>
              <LanguageSwitcher />
              <Button 
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="animate-gradient text-sm lg:text-base px-4 lg:px-6 py-2 lg:py-3"
              >
                {t('nav.bookCall')}
              </Button>
            </div>
            
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-[#F5ECE4] p-2">
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden absolute w-full mt-2 bg-[#292929]/40 backdrop-blur-[6px] border border-[#F5ECE4]/10 rounded-xl sm:rounded-2xl">
            <div className="px-4 pt-4 pb-6 space-y-3">
              <a 
                href="#services" 
                onClick={(e) => handleNavClick(e, 'services')}
                className="block px-3 py-2 text-[#F5ECE4]/80 hover:text-[#FC6A0A] transition-colors text-base"
              >
                {t('nav.services')}
              </a>
              <a 
                href="#process" 
                onClick={(e) => handleNavClick(e, 'process')}
                className="block px-3 py-2 text-[#F5ECE4]/80 hover:text-[#FC6A0A] transition-colors text-base"
              >
                {t('nav.process')}
              </a>
              <a 
                href="#contact" 
                onClick={(e) => handleNavClick(e, 'contact')}
                className="block px-3 py-2 text-[#F5ECE4]/80 hover:text-[#FC6A0A] transition-colors text-base"
              >
                {t('nav.contact')}
              </a>
              <div className="px-3 py-2">
                <LanguageSwitcher />
              </div>
              <Button 
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                className="w-full animate-gradient text-base"
              >
                {t('nav.bookCall')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;