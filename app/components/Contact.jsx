"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../../assets/assets';
import Image from 'next/image';

const Contact = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id='contact' 
      className='w-full px-[12%] py-24 bg-[#030712] relative'
    >
      <div className="text-center mb-16">
        <h4 className='text-blue-400 text-lg font-Ovo mb-2'>Get in touch</h4>
        <h2 className='text-5xl font-Ovo font-bold text-white'>Let's build something.</h2>
      </div>

      <div className='max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6'>
        
        {/* Card 1: The Form */}
        <motion.form 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          className='p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md'
        >
          <div className="grid grid-cols-1 gap-6">
            <input type="text" placeholder="Name" className="w-full p-4 rounded-xl bg-[#0a1120] border border-white/10 text-white focus:border-blue-500 outline-none transition-all" />
            <input type="email" placeholder="Email" className="w-full p-4 rounded-xl bg-[#0a1120] border border-white/10 text-white focus:border-blue-500 outline-none transition-all" />
            <textarea placeholder="Tell me about your project..." rows={4} className="w-full p-4 rounded-xl bg-[#0a1120] border border-white/10 text-white focus:border-blue-500 outline-none transition-all"></textarea>
            <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all">Send Message</button>
          </div>
        </motion.form>

        {/* Card 2: Contact Details & Socials */}
        <div className='flex flex-col gap-6'>
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className='p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex-1 flex flex-col justify-center'
          >
            <h3 className='text-white font-bold mb-4'>Direct Access</h3>
            <p className='text-gray-400 mb-6'>I'm currently available for freelance architecture projects and technical consulting.</p>
            
            <div className="flex flex-col gap-4">
               <div className="flex items-center gap-3 text-white">
                  <span className='text-blue-400'>Email:</span>
                  <span className='font-mono'>njugunak.kevin@gmail.com</span>
               </div>
               <div className="flex items-center gap-3 text-white">
                  <span className='text-blue-400'>Location:</span>
                  <span>Nairobi, Kenya</span>
               </div>
            </div>
          </motion.div>

          {/* Social Links Tile */}
          <motion.div 
             initial={{ y: 20, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             className='p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-between'
          >
            <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition">
               <Image src={assets.github_icon} alt="GitHub" className="w-6 invert" /> GitHub
            </a>
            <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition">
               <Image src={assets.linkedin_icon} alt="LinkedIn" className="w-6 invert" /> LinkedIn
            </a>
            <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition">
               <Image src={assets.twitter_icon} alt="Twitter" className="w-6 invert" /> Twitter
            </a>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default Contact;