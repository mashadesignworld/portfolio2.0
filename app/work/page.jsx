"use client";
import { workData, assets } from '../../assets/assets';
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link';
import Navbar from '../components/Navbar'; // Adjust path if needed
import Footer from '../components/Footer'; // Adjust path if needed

const WorkPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  return (
    <div className="bg-[#030712] min-h-screen font-Ovo selection:bg-blue-500/30">
      <Navbar />
      
      <main className="px-[10%] pt-40 pb-24">
        {/* Header Section */}
        <div className="max-w-4xl mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="text-blue-400 text-sm font-bold uppercase tracking-widest flex items-center gap-2 mb-8 group">
              <span className="group-hover:-translate-x-2 transition-transform">←</span> Back to Home
            </Link>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter"
          >
            Archive <span className="text-gray-600">&</span> Works.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-xl leading-relaxed max-w-2xl"
          >
            A comprehensive look at the systems I've architected—from 
            <span className="text-white"> distributed signature portals</span> to 
            <span className="text-white"> agri-tech ecosystems</span>.
          </motion.p>
        </div>

        {/* Technical Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-24"
        >
          {workData.map((project, index) => (
            <motion.section 
              key={project.id}
              variants={itemVariants}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
            >
              {/* Visual Side */}
              <div className="lg:col-span-7">
                <Link href={`/project/${project.id}`}>
                  <div className="relative aspect-[16/9] rounded-[2rem] overflow-hidden border border-white/10 bg-[#0a1120]">
                    <div 
                      className="absolute inset-0 bg-cover bg-center grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                      style={{ backgroundImage: `url('${project.bgImage}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#030712]/80 via-transparent to-transparent" />
                  </div>
                </Link>
              </div>

              {/* Data Side */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-3 mb-6">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-widest font-bold text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h2>
                
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  {project.fullDescription.split('.')[0]}. {project.challenges}
                </p>

                <div className="flex items-center gap-6">
                  <Link 
                    href={`/project/${project.id}`}
                    className="text-white font-bold text-sm uppercase tracking-widest border-b-2 border-blue-600 pb-1 hover:text-blue-400 transition-colors"
                  >
                    View Technical Case
                  </Link>
                  {project.url && (
                    <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-white transition-colors"
                    >
                      <Image src={assets.send_icon} alt="Live" className="w-5 invert opacity-50 hover:opacity-100 transition-opacity" />
                    </a>
                  )}
                </div>
              </div>
            </motion.section>
          ))}
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}

export default WorkPage;