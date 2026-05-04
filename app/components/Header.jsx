"use client";
import React from 'react';
import Image from 'next/image';
import { assets } from '../../assets/assets';
import { motion } from 'framer-motion';

const Header = () => {
  // Animation variants for cleaner code
  const fadeInUp = {
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className='relative min-h-screen w-full flex items-center overflow-hidden bg-[#030712] pt-32 lg:pt-0'>
      
      {/* --- Classy Background Layer --- */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/10 blur-[130px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-600/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] pointer-events-none"></div>
      </div>

      <div className='w-11/12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 py-20 lg:py-0'>
        
        {/* LEFT SIDE: Content */}
        <div className='flex-[1.2] text-center lg:text-left order-2 lg:order-1 mt-10 lg:mt-0'>
          <motion.h3 
            {...fadeInUp}
            className='flex items-center justify-center lg:justify-start gap-3 text-lg md:text-xl font-medium text-blue-400 mb-4 tracking-wide'
          >
            Hello, I&apos;m Kevin Macharia 
            <motion.span 
               animate={{ rotate: [0, 15, -15, 15, 0] }} 
               transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}
            >
              <Image src={assets.hand_icon} alt='' className='w-6'/>
            </motion.span>
          </motion.h3>

          <motion.h1 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className='text-5xl sm:text-7xl lg:text-[84px] font-bold leading-[1.1] text-white mb-8 tracking-tight'
          >
            Full Stack <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 font-serif">Developer</span> <br />
            <span className="text-gray-200 text-2xl font-light">Nextjs , Typescript, Postgresql , Mongodb, Laravel Php, </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className='max-w-xl mx-auto lg:mx-0 text-gray-400 text-lg md:text-xl leading-relaxed mb-12 font-light'
          >
            I build scalable, high-performance  <span className="text-white font-medium underline decoration-blue-500/50 underline-offset-4">web apps that solve </span> real business problems.
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className='flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start'
          >
            <a href='#work' 
               className='group relative px-10 py-4 rounded-full bg-blue-600 text-white font-bold flex items-center gap-3 transition-all hover:bg-blue-500 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(37,99,235,0.3)]'>
              View Projects 
              <Image src={assets.right_arrow_white} alt='' className='w-4 group-hover:translate-x-1 transition-transform' />
            </a>
            
            <a href='#contact' 
               className='group px-10 py-4 border rounded-full border-white/10 text-white flex items-center gap-3 transition-all hover:bg-white/5 hover:border-white/30 backdrop-blur-sm'>
              Hire Me
              <Image src={assets.download_icon} alt='' className='w-4 invert opacity-70 group-hover:opacity-100 transition-opacity' />
            </a>
          </motion.div>
        </div>

        {/* RIGHT SIDE: Image Section */}
        {/* RIGHT SIDE: Image Section */}
<motion.div 
  initial={{ scale: 0.9, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 1, ease: "easeOut" }}
  /* Changed order: on mobile (default) it's order-2, on large screens it's order-2 */
  /* This ensures text is always first on mobile */
  className='flex-1 flex justify-center lg:justify-end order-2 lg:order-2 mt-12 lg:mt-0'
>
  {/* Container size: Smaller on mobile (w-64), larger on desktop (lg:w-[480px]) */}
  <div className='relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[480px] lg:h-[480px]'>
    
    {/* Subtle Visual Decor */}
    <div className="absolute inset-0 border-[1px] border-blue-500/10 rounded-full animate-[spin_40s_linear_infinite]" />
    
    {/* Main Image Mask */}
    <div className='absolute inset-8 lg:inset-12 rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden border border-white/5 bg-[#0a1120]'>
      <Image 
        src={assets.profile_img} 
        alt='Kevin Macharia' 
        fill
        className='object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000'
      />
    </div>
    
    {/* Toned Down Badge 1: Technical Focus */}
    <motion.div 
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      /* Positioned higher and further left on mobile to avoid overlap */
      className='absolute top-4 -left-4 lg:top-24 lg:-left-4 bg-[#030712]/80 backdrop-blur-md border border-white/10 p-3 lg:p-4 rounded-xl z-20'
    >
      <div className="flex flex-col gap-0.5 lg:gap-1">
        <span className='text-[8px] lg:text-[10px] text-gray-500 font-bold uppercase tracking-widest'>Specialization</span>
        <span className='text-white text-[10px] lg:text-xs font-medium whitespace-nowrap'>System Design</span>
      </div>
    </motion.div>

    {/* Toned Down Badge 2: Status/Availability */}
    <motion.div 
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
      /* Positioned lower and further right on mobile */
      className='absolute bottom-4 -right-4 lg:bottom-24 lg:-right-2 bg-[#030712]/80 backdrop-blur-md border border-white/10 p-2 lg:p-3 rounded-full px-4 lg:px-5 z-20 flex items-center gap-2'
    >
      <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-green-500 animate-pulse"></span>
      <p className='text-white text-[9px] lg:text-[11px] font-medium tracking-wide whitespace-nowrap'>Available for Q2</p>
    </motion.div>
  </div>
</motion.div>

      </div>
    </div>
  );
}

export default Header;