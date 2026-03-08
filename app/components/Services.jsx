"use client";
import { serviceData, assets } from '../../assets/assets';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

const Services = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id='services' 
      className='w-full px-[12%] py-24 scroll-mt-20 bg-[#030712] relative'
    >
      {/* Subtle Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-10">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-500/5 blur-[120px] rounded-full"></div>
      </div>

      <div className="text-center mb-16">
        <motion.h4 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className='text-blue-400 text-lg font-Ovo mb-2 uppercase tracking-[0.2em] text-sm'
        >
          Expertise
        </motion.h4>
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className='text-5xl font-Ovo font-bold text-white mb-6'
        >
          Specialized Services
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className='text-center max-w-2xl mx-auto font-Ovo text-gray-400 text-lg leading-relaxed'
        >
          I design and deploy production-ready applications using the modern web stack. 
          From <span className="text-white">Next.js</span> frontends to scalable <span className="text-white">Laravel</span> backends.
        </motion.p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-10'>
        {serviceData.map(({ icon, title, description, link }, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className='relative group cursor-pointer p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/50 hover:bg-white/[0.07]'
          >
            {/* The Animated Border Glow (World-Class Touch) */}
            <div className="absolute inset-0 rounded-3xl transition-opacity opacity-0 group-hover:opacity-100 duration-500 pointer-events-none">
                <div className="absolute inset-[-1px] rounded-3xl bg-gradient-to-br from-blue-500/20 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.1)]"></div>
            </div>

            <div className='relative z-10'>
              <div className='w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500'>
                <Image src={icon} alt={title} className='w-7 invert' />
              </div>

              <h3 className='text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors'>
                {title}
              </h3>

              <p className='text-sm text-gray-400 leading-6 mb-6 group-hover:text-gray-300 transition-colors'>
                {description}
              </p>

              <div className='flex items-center gap-2 text-xs font-bold text-blue-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0'>
                Learn More 
                <Image src={assets.right_arrow_white} alt="arrow" className='w-3 invert' />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Services;