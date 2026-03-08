"use client";
import { infoList, toolsData, assets } from '../../assets/assets';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

const About = ({ isDarkMode }) => {
  // We combine your toolsData with the specific full-stack icons you requested
  // Ensure these keys exist in your assets/assets.js file
  const extendedTools = [
    { name: 'VS Code', icon: assets.nextjs_icon || toolsData[0] },
    { name: 'Firebase', icon: assets.laravel_icon || toolsData[1] },
    { name: 'MongoDb', icon: assets.postgres_icon || toolsData[2] },
    { name: 'Figma', icon: assets.mysql_icon || toolsData[3] },
    { name: 'Git', icon: assets.mongodb_icon || toolsData[4] },
    { name: 'Prisma', icon: assets.prisma_icon || toolsData[5] },
    { name: 'Laravel', icon: assets.git_icon || toolsData[6] },
    { name: 'PostgreSQL', icon: assets.node_icon || toolsData[7] },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id='about' 
      className='w-full px-[12%] py-24 scroll-mt-20 relative bg-gradient-to-b from-[#030712] via-[#0a1120] to-[#0f172a] overflow-hidden'
    >
      {/* --- Classy Background Glows --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-600 blur-[180px] rounded-full"></div>
      </div>

      {/* --- Section Headers --- */}
      <div className="text-center mb-16">
        <motion.h4 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className='text-blue-400 text-lg font-Ovo mb-2'
        >
          Introduction
        </motion.h4>
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className='text-5xl font-Ovo font-bold text-white'
        >
          About Me
        </motion.h2>
      </div>

      {/* --- BENTO GRID START --- */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto'>
        
        {/* Card 1: The Bio (Spans 2 columns) */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={{ y: -5 }}
          className='md:col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-center'
        >
          <p className='text-gray-300 text-lg md:text-xl font-Ovo leading-relaxed'>
            A high-performance **Full-Stack Developer** focused on building scalable systems. 
            I bridge the gap between complex backend logic <span className='text-blue-400 font-bold'>(Laravel/Node.js)</span> and fluid, 
            interactive frontends <span className='text-cyan-400 font-bold'>(Next.js)</span>. My specialty is creating unified ecosystems 
            where dashboards and consumer apps share a single source of truth via <span className='text-indigo-400 font-bold'>Prisma</span> and <span className='text-indigo-400 font-bold'>PostgreSQL</span>.
          </p>
        </motion.div>

        {/* Card 2: Profile Image (The Visual Focus) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.02 }}
          className='relative group rounded-3xl overflow-hidden border border-white/10 min-h-[300px]'
        >
          <Image 
            src={assets.profile_img} 
            alt='user' 
            fill
            className='object-cover grayscale group-hover:grayscale-0 transition-all duration-700'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent' />
          <div className='absolute bottom-6 left-6'>
            <p className='text-white font-bold tracking-widest uppercase text-xs opacity-80'>Based in</p>
            <p className='text-blue-400 font-bold text-lg'>Nairobi, Kenya</p>
          </div>
        </motion.div>

        {/* Card 3: Info List (Education, Experience, etc.) */}
        {infoList.map(({ icon, title, description }, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
            className='p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md group'
          >
            <div className='w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-all duration-300'>
               <Image src={icon} alt={title} className='w-6 invert' />
            </div>
            <h3 className='text-white font-bold mb-2'>{title}</h3>
            <p className='text-gray-400 text-sm leading-relaxed'>{description}</p>
          </motion.div>
        ))}

        {/* Card 4: Technical Stack (The "Full Width" Power Card) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className='md:col-span-3 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md relative overflow-hidden'
        >
          <div className="relative z-10">
            <h3 className='text-white font-bold mb-8 flex items-center gap-3 text-sm uppercase tracking-[0.3em]'>
              <span className='w-12 h-[1px] bg-blue-500'></span>
              Engineering Stack & Core Tools
            </h3>
            
            <ul className='flex flex-wrap gap-4 md:gap-6'>
              {extendedTools.map((tool, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                    delay: index * 0.05 
                  }}
                  whileHover={{ y: -10, rotate: index % 2 === 0 ? 6 : -6 }}
                  className='group relative'
                >
                  {/* Tooltip */}
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-all bg-blue-600 text-white text-[10px] py-1 px-2 rounded font-bold z-20">
                    {tool.name}
                  </span>

                  <div className='w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-[#0a1120] border border-white/10 rounded-2xl p-4 shadow-xl group-hover:border-blue-500/50 transition-all'>
                    <Image 
                      src={tool.icon} 
                      alt={tool.name} 
                      className='w-full h-full object-contain'
                    />
                  </div>
                </motion.li>
              ))}
            </ul>

            {/* Bottom Status Bar */}
            <div className="mt-10 pt-6 border-t border-white/5 flex flex-wrap gap-6 text-[10px] uppercase tracking-widest font-mono text-gray-500">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-gray-300">Available for Architecture Projects</span>
              </div>
              <div>• Next.js 15 Full-Stack</div>
              <div>• Scalable Database Design</div>
              <div>• REST & GraphQL APIs</div>
            </div>
          </div>

          {/* Decorative background circle */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full"></div>
        </motion.div>

      </div>
    </motion.div>
  );
}

export default About;