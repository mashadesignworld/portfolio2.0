"use client";
import { workData, assets } from '../../assets/assets';
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link';

const Work = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
    },
  };

  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }} 
      variants={containerVariants}
      id='work' 
      className='w-full px-[10%] py-24 scroll-mt-20 bg-[#030712] relative'
    >
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[150px] -z-10 rounded-full" />

      <div className="text-center mb-20">
        <motion.h4 
          variants={cardVariants}
          className='text-blue-400 text-sm font-bold uppercase tracking-[0.4em] mb-4'
        >
          Case Studies
        </motion.h4>
        <motion.h2 
          variants={cardVariants}
          className='text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight'
        >
          Selected Works
        </motion.h2>
        <motion.p 
          variants={cardVariants}
          className='text-center max-w-2xl mx-auto text-gray-500 text-lg leading-relaxed'
        >
          Focusing on <span className="text-white">Scalable Architecture</span> and 
          <span className="text-white"> Data-Driven</span> interfaces across distributed systems.
        </motion.p>
      </div>

      <motion.div 
        className='grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12'
      >
        {workData.map((project, index) => (
          <Link href={`/project/${project.id}`} key={index} className="block">
            <motion.div 
              variants={cardVariants} 
              whileHover={{ y: -8 }}
              className='relative aspect-[16/10] rounded-[2.5rem] overflow-hidden border border-white/10 group bg-[#0a1120] cursor-pointer shadow-2xl'
            >
              {/* Image Treatment - Subtle Grayscale to Color */}
              <div 
                className='absolute inset-0 bg-no-repeat bg-cover bg-center grayscale-[0.4] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700'
                style={{ backgroundImage: `url(${project.bgImage})` }}
              >
                {/* Dark Overlays for Text Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              </div>

              {/* Floating Tech Tag */}
              <div className="absolute top-8 left-8 z-20 flex gap-2">
                <span className="bg-white/10 backdrop-blur-md border border-white/10 text-white text-[10px] py-1.5 px-4 rounded-full uppercase tracking-widest font-bold">
                   {project.title.includes("Sign") ? "Distributed System" : "Web App"}
                </span>
              </div>

              {/* World Class Hover Content */}
              <div className='absolute bottom-0 left-0 w-full p-8 lg:p-12 z-30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500'>
                <div className="flex items-end justify-between border-b border-white/10 pb-6">
                    <div className="max-w-[70%]">
                        <h2 className='text-white font-bold text-2xl md:text-3xl mb-2 tracking-tight'>{project.title}</h2>
                        <p className='text-gray-400 text-sm md:text-base line-clamp-1 group-hover:text-gray-200 transition-colors'>
                             {project.description}
                        </p>
                    </div>
                    
                    <motion.div 
                      className='w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg transform scale-0 group-hover:scale-100 transition-all duration-500 ease-out'
                    >
                      <Image src={assets.send_icon} alt="View" className='w-5 invert' />
                    </motion.div>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>

      {/* Footer CTA */}
      <motion.div 
        variants={cardVariants}
        className="flex justify-center mt-20"
      >
        <Link href="/work" className="group flex items-center gap-4 px-10 py-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-white/10 transition-all">
          <span className="text-xs font-bold tracking-[0.3em] uppercase">Browse Full Archive</span>
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center group-hover:translate-x-2 transition-transform">
             <Image src={assets.right_arrow_white} alt="arrow" className="w-3" />
          </div>
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default Work;