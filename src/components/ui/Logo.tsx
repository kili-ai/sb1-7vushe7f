import React from 'react';

const Logo = () => {
  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button 
      onClick={handleClick}
      className="flex items-center focus:outline-none"
      aria-label="Scroll to top"
    >
      <img 
        src="https://i.imgur.com/bP0U2lS.png" 
        alt="Kili AI Logo" 
        className="h-24 sm:h-32 lg:h-40 w-auto"
      />
    </button>
  );
};

export default Logo;