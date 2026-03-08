"use client";
import React from 'react';
import Image from 'next/image';
import { assets } from '../../assets/assets';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <div className='relative min-h-screen w-full flex items-center overflow-hidden bg-[#030712]'>
      {/* --- Classy Background Layer --- */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      </div>

      <div className='w-11/12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 py-20 lg:py-0'>
        
        {/* LEFT SIDE: Content */}
        <div className='flex-1 text-center lg:text-left order-2 lg:order-1'>
          <motion.h3 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className='flex items-center justify-center lg:justify-start gap-2 text-xl md:text-2xl font-Ovo text-blue-400 mb-4'
          >
            Hello, I'm Kevin Macharia 
            <motion.span animate={{ rotate: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}>
              <Image src={assets.hand_icon} alt='' className='w-6'/>
            </motion.span>
          </motion.h3>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className='text-4xl sm:text-6xl lg:text-[72px] font-Ovo leading-tight text-white mb-6'
          >
            Full Stack <span className="italic text-gray-500 font-light">Architect</span> <br />
            Based in Kenya
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className='max-w-xl mx-auto lg:mx-0 font-Ovo text-gray-400 text-lg md:text-xl leading-relaxed mb-10'
          >
            I build robust <span className="text-white">Next.js</span> interfaces powered by 
            scalable <span className="text-white">Laravel</span> backends. Specializing in 
            real-time dashboards and high-performance web ecosystems.
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className='flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start'
          >
            <a href='#contact' 
               className='group px-8 py-4 rounded-full bg-white text-black flex items-center gap-3 transition-all hover:bg-blue-500 hover:text-white hover:scale-105 active:scale-95 shadow-xl shadow-white/5'>
              Start a Project 
              <Image src={assets.right_arrow_white} alt='' className='w-4 group-hover:translate-x-1 transition-transform invert group-hover:invert-0' />
            </a>
            
            <a href='/cv.pdf' download
               className='px-8 py-4 border rounded-full border-white/20 text-white flex items-center gap-3 transition-all hover:bg-white/5 hover:border-white/40'>
              Download CV 
              <Image src={assets.download_icon} alt='' className='w-4 invert' />
            </a>
          </motion.div>
        </div>

        {/* RIGHT SIDE: Image */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className='flex-1 flex justify-center lg:justify-end order-1 lg:order-2'
        >
          <div className='relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[450px] lg:h-[450px]'>
            {/* Animated Rings/Decor around the image */}
            <div className="absolute inset-0 border border-blue-500/20 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 border border-indigo-500/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            
            {/* The Image Container */}
            <div className='absolute inset-8 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl'>
              <Image 
                src={assets.profile_img} 
                alt='Kevin Macharia' 
                fill
                className='object-cover grayscale hover:grayscale-0 transition-all duration-700'
              />
            </div>
            
            {/* Floating Tech Badge (The Full-Stack Flex) */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className='absolute top-10 -left-5 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl'
            >
              <p className='text-[10px] text-blue-400 font-bold uppercase tracking-widest'>Current Stack</p>
              <p className='text-white text-sm font-semibold'>Next.js + Laravel</p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  )
}

export default Header;