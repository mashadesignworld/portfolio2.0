"use client";
import Image from 'next/image'
import React from 'react'
import {  assets } from '../../assets/assets';
import { motion } from 'framer-motion'

const Footer = ({ isDarkMode }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='mt-20 py-12 bg-[#030712] relative overflow-hidden'>
      {/* Decorative top border gradient */}
      <div className='w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12' />

      <div className='text-center'>
        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Image 
            src={isDarkMode ? assets.logonew : assets.logo} 
            alt='logo' 
            className='w-36 mx-auto mb-4 grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer' 
          />
        </motion.div>

        {/* Email with Hover Effect */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className='w-max flex items-center gap-3 mx-auto text-gray-400 hover:text-blue-400 transition-colors duration-300 cursor-pointer group'
        >
          <div className="p-2 bg-white/5 rounded-lg group-hover:bg-blue-500/10 transition-colors">
            <Image 
              src={isDarkMode ? assets.mail_icon_dark : assets.mail_icon} 
              alt='mail' 
              className='w-5 invert opacity-70 group-hover:opacity-100 group-hover:invert-0' 
            />
          </div>
          <span className="font-Ovo tracking-wide">njugunak.kevin@gmail.com</span>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className='mt-16 px-[10%]'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 py-8'>
          
          {/* Copyright & Branding */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className='flex items-center gap-4 text-gray-500 font-Ovo text-sm'
          >
            <p>&copy; {currentYear} Kevin Macharia.</p>
            <span className="hidden md:inline text-white/10">|</span>
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-60">Full Stack Architect</p>
          </motion.div>

          {/* Social Links with Floating Animation */}
          <ul className='flex items-center gap-8 justify-center'>
            {[
              { name: 'Github', link: 'https://github.com/mashadesignworld' },
              { name: 'LinkedIn', link: 'https://linkedin.com/in/kevin-macharia-584b7861' },
              { name: 'Twitter', link: 'https://x.com/KevinMa43457608' }
            ].map((social, index) => (
              <motion.li 
                key={index}
                whileHover={{ y: -3 }}
                className='relative group'
              >
                <a 
                  href={social.link} 
                  target='_blank' 
                  rel="noreferrer"
                  className='text-gray-500 group-hover:text-white transition-colors duration-300 text-sm font-medium'
                >
                  {social.name}
                </a>
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Subtle Background Glow */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  )
}

export default Footer