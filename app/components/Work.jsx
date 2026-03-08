"use client";
import { workData, assets } from '../../assets/assets';
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link';

const Work = () => {
  // 1. Define the orchestration variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Delay between each card appearing
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.95 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: [0.25, 1, 0.5, 1] 
      }
    },
  };

  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }} 
      variants={containerVariants}
      id='work' 
      className='w-full px-[12%] py-24 scroll-mt-20 bg-[#030712]'
    >
      <div className="text-center mb-16">
        <motion.h4 
          variants={cardVariants}
          className='text-blue-400 text-lg font-Ovo mb-2 uppercase tracking-[0.2em] text-sm'
        >
          My Portfolio
        </motion.h4>
        <motion.h2 
          variants={cardVariants}
          className='text-5xl font-Ovo font-bold text-white mb-6'
        >
          Latest Projects
        </motion.h2>
        <motion.p 
          variants={cardVariants}
          className='text-center max-w-2xl mx-auto font-Ovo text-gray-400 text-lg'
        >
          From intricate dashboards using <span className="text-white">Laravel</span> to high-performance 
          frontends in <span className="text-white">Next.js</span>.
        </motion.p>
      </div>

      {/* 2. Project Grid */}
      <motion.div 
        className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 my-10'
      >
        {workData.map((project, index) => (
          <Link href={`/project/${project.id}`} key={index}>
            <motion.div 
              variants={cardVariants} 
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              className='relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 group bg-[#030712] cursor-pointer'
            >
              {/* Project Image Container */}
              <div 
                className='absolute inset-0 bg-no-repeat bg-cover bg-center transition-transform duration-1000 group-hover:scale-110'
                style={{ backgroundImage: `url(${project.bgImage})` }}
              >
                <div className="absolute inset-0 bg-black/50 transition-opacity duration-500 group-hover:opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/20 to-transparent opacity-90" />
              </div>

              {/* Tech Stack Floating Badge */}
              <div className="absolute top-6 right-6 z-20">
                <span className="bg-[#1e293b]/60 backdrop-blur-md border border-white/10 text-white text-[10px] py-1.5 px-4 rounded-full uppercase tracking-widest font-bold shadow-2xl">
                  Full Stack
                </span>
              </div>

              {/* Content Card - Glassmorphism */}
              <div className='absolute bottom-6 left-1/2 -translate-x-1/2 w-[92%] bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[1.5rem] p-6 flex items-center justify-between transition-all duration-500 group-hover:bottom-8 group-hover:bg-white/10 shadow-2xl z-30'>
                <div className='flex-1 pr-4'>
                  <h2 className='text-white font-bold text-xl mb-1.5 tracking-tight'>{project.title}</h2>
                  <p className='text-gray-400 text-xs font-Ovo leading-relaxed line-clamp-2 group-hover:text-gray-200 transition-colors'>
                     {project.description}
                  </p>
                </div>

                {/* Changed motion.a to motion.div because it is nested inside a Link */}
                <motion.div 
                  whileHover={{ scale: 1.1, backgroundColor: '#3b82f6' }}
                  whileTap={{ scale: 0.9 }}
                  className='w-11 h-11 rounded-full bg-white/10 border border-white/10 flex items-center justify-center transition-colors'
                >
                  <Image src={assets.send_icon} alt="View" className='w-4 invert opacity-80' />
                </motion.div>
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>

      {/* 3. Footer Button - Removed the broken Link wrapper */}
      <motion.div 
        variants={cardVariants}
        className="flex justify-center mt-16"
      >
        <Link href="/work" className="flex items-center gap-3 px-12 py-4 border border-white/10 rounded-full text-white hover:bg-white/5 hover:border-blue-500/50 transition-all text-xs font-bold tracking-[0.2em] uppercase">
          Explore All Projects
          <Image src={assets.right_arrow_white} alt="projects" className="w-4" />
        </Link>
      </motion.div>
    </motion.div>
  )
}

export default Work