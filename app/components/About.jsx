"use client";
import { infoList, toolsData, assets } from '../../assets/assets';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  // Cleaned up tool mapping to ensure icons match the tech
const extendedTools = [
  { name: 'Next Js', icon: assets.nextjs },
  { name: 'Laravel', icon: assets.laravel },
  { name: 'PostgreSQL', icon: assets.postgresql_svgrepo_com || assets.PostgreSQL_wordmark_light },
  { name: 'Prisma', icon: assets.Prisma_dark },
  { name: 'MongoDB', icon: assets.mongodb },
  { name: 'Typescript', icon: assets.typescript },
  { name: 'Git', icon: assets.git },
  { name: 'Tailwind Css', icon: assets.tailwind },
];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id='about' 
      /* Reduced top padding (py-12) to close the gap with Header */
      className='w-full px-[12%] py-12 lg:py-24 scroll-mt-20 relative bg-[#030712] overflow-hidden'
    >
      {/* --- Subtle Background Elements --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-600/5 blur-[120px] rounded-full"></div>
      </div>

      {/* --- Section Headers --- */}
      <div className="text-center mb-12 lg:mb-20">
        <motion.h4 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          className='text-blue-400 text-sm uppercase tracking-[0.3em] font-bold mb-3'
        >
          Introduction
        </motion.h4>
        <motion.h2 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className='text-4xl md:text-6xl font-bold text-white tracking-tight'
        >
          About Me
        </motion.h2>
      </div>

      {/* --- BENTO GRID START --- */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto'>
        
        {/* Card 1: The Bio (Spans 2 columns) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          className='md:col-span-2 p-8 lg:p-12 rounded-[2.5rem] bg-white/[0.03] border border-white/10 backdrop-blur-md flex flex-col justify-center'
        >
          <p className='text-gray-400 text-lg md:text-xl leading-relaxed'>
            Full-Stack Developer specializing in <span className='text-white font-medium'>high-resilience web applications</span>. 
            I build reliable systems where data meets intuitive design, ensuring performance from the database to the final interface.
          </p>
          <p className='text-gray-500 text-base md:text-lg leading-relaxed mt-4'>
            I focus on creating clean, scalable architectures that simplify difficult technical 
            challenges into seamless user experiences.
          </p>
        </motion.div>

        {/* Card 2: Visual Focus (Profile) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className='relative group rounded-[2.5rem] overflow-hidden border border-white/10 aspect-square md:aspect-auto'
        >
          <Image 
            src={assets.profile_img} 
            alt='Kevin' 
            fill
            className='object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-60' />
          <div className='absolute bottom-8 left-8'>
            <p className='text-blue-400 font-bold text-sm uppercase tracking-widest'>Nairobi, KE</p>
          </div>
        </motion.div>
{/* Info Cards (Education/Experience/Projects) */}
          {infoList.map(({ icon, title, description }, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              /* WORLD-CLASS UPGRADES: 
                1. Added "hover:border-blue-500/50" for a focused glow.
                2. Added "relative overflow-hidden" to contain a hidden spotlight effect.
              */
              className='relative overflow-hidden p-8 rounded-[2.5rem] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 hover:border-blue-500/50 hover:bg-white/[0.07] transition-all duration-500 group'
            >
              {/* 1. Subtle Radial Gradient Spotlight (Appears on Hover) */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,_50%)_var(--y,_50%),rgba(59,130,246,0.1),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* 2. Icon Container with Glass Effect */}
              <div className='relative z-10 w-14 h-14 bg-gradient-to-b from-blue-500/20 to-blue-600/5 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/20 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] group-hover:scale-110 transition-all duration-500'>
                <Image 
                  src={icon} 
                  alt={title} 
                  className='w-7 opacity-90 group-hover:opacity-100 invert transition-all' 
                />
              </div>

              {/* 3. Text Content with Better Spacing */}
              <div className="relative z-10">
                <h3 className='text-white font-bold text-xl mb-3 tracking-tight group-hover:text-blue-400 transition-colors duration-300'>
                  {title}
                </h3>
                <p className='text-gray-400 text-[15px] leading-[1.6] group-hover:text-gray-300 transition-colors duration-300'>
                  {description}
                </p>
              </div>

              {/* 4. Decorative Corner "Tech" Accent */}
              <div className="absolute top-4 right-4 w-1 h-1 rounded-full bg-blue-500/40 group-hover:bg-blue-400 group-hover:scale-[2] transition-all duration-500" />
            </motion.div>
          ))}

        {/* Card 4: Technical Stack */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className='md:col-span-3 p-8 lg:p-12 rounded-[2.5rem] bg-gradient-to-b from-blue-500/20 to-blue-600/5 border border-blue-500/20 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] group-hover:scale-110 transition-all duration-500 relative overflow-hidden'
        >
          <h3 className='text-white font-bold mb-10 flex items-center gap-4 text-xs uppercase tracking-[0.4em]'>
            <span className='w-8 h-[1px] bg-blue-500'></span>
            Core Engineering Stack 
          </h3>
          
          <div className='grid grid-cols-4 md:grid-cols-8 gap-4 lg:gap-8'>
            {extendedTools.map((tool, index) => (
              <div key={index} className='flex flex-col items-center gap-3 group'>
                <div className='w-14 h-14 lg:w-16 lg:h-16 flex items-center justify-center bg-[#0a1120] border border-white/5 rounded-2xl p-3 group-hover:border-blue-500/40 transition-all'>
                  {tool.icon ? (
                    <Image src={tool.icon} alt={tool.name} className='w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all' />
                  ) : (
                    <div className="w-2 h-2 bg-white/10 rounded-full" />
                  )}
                </div>
                <span className='text-[10px] text-gray-600 font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity'>
                  {tool.name}
                </span>
              </div>
            ))}
          </div>

          {/* Status Bar */}
          <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/5 border border-green-500/20 rounded-full">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-green-500 text-[10px] font-bold uppercase tracking-widest">Open for Collaboration</span>
            </div>
            <span className="text-gray-600 text-[10px] font-mono">System Architecture • Full-Stack Development • API Design</span>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}

export default About;