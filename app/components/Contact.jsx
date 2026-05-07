"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { assets } from '../../assets/assets';
import Image from 'next/image';

const Contact = () => {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending....");
    const formData = new FormData(event.target);

    // This uses Web3Forms - free and very reliable for Next.js
    formData.append("access_key", "27a352d5-953a-4b48-93cc-50a7f14261e0"); 

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message Sent Successfully! ✨");
      setIsSubmitting(false);
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id='contact' 
      className='w-full px-[12%] py-24 bg-[#030712] relative'
    >
      <div className="text-center mb-16">
        <motion.h4 
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className='text-blue-400 text-sm font-bold uppercase tracking-[0.3em] mb-2'
        >
          Get in touch
        </motion.h4>
        <motion.h2 
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className='text-5xl font-Ovo font-bold text-white'
        >
          Let's build something.
        </motion.h2>
      </div>

      <div className='max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8'>
        
        {/* Card 1: The Form */}
        <motion.form 
          onSubmit={onSubmit}
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          className='p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md'
        >
          <div className="grid grid-cols-1 gap-6">
            <div className="relative">
               <input name="name" required type="text" placeholder="Name" className="w-full p-4 rounded-xl bg-[#0a1120] border border-white/10 text-white focus:border-blue-500 outline-none transition-all placeholder:text-gray-600" />
            </div>
            
            <div className="relative">
               <input name="email" required type="email" placeholder="Email" className="w-full p-4 rounded-xl bg-[#0a1120] border border-white/10 text-white focus:border-blue-500 outline-none transition-all placeholder:text-gray-600" />
            </div>

            <div className="relative">
               <textarea name="message" required placeholder="Tell me about your project..." rows={4} className="w-full p-4 rounded-xl bg-[#0a1120] border border-white/10 text-white focus:border-blue-500 outline-none transition-all placeholder:text-gray-600"></textarea>
            </div>

            <button 
              disabled={isSubmitting}
              className={`w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Architecting Message...' : 'Send Message'}
              {!isSubmitting && <Image src={assets.send_icon} alt="" className="w-4 invert" />}
            </button>
            
            <p className="text-center text-sm text-gray-400 mt-2">{result}</p>
          </div>
        </motion.form>

        {/* Card 2: Contact Details & Socials */}
        <div className='flex flex-col gap-6'>
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className='p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex-1 flex flex-col justify-center relative overflow-hidden group'
          >
            {/* Background Accent */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-blue-600/10 blur-3xl rounded-full transition-all group-hover:bg-blue-600/20" />

            <h3 className='text-white font-bold text-xl mb-4'>Direct Access</h3>
            <p className='text-gray-400 mb-8 leading-relaxed'>
              I'm currently available for <span className="text-white">full-stack web architecture</span>, 
              API integrations, and technical consulting.
            </p>
            
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-4 text-white group/item">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    @
                  </div>
                  <span className='font-mono text-sm md:text-base'>{assets.mail_icon ? <Image src={assets.mail_icon} alt="" className="w-4" /> : null} njugunak.kevin@gmail.com</span>
                </div>
                <div className="flex items-center gap-4 text-white">
  <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
    {/* Only render if the asset exists and is not an empty string */}
    {assets.location_icon ? (
      <Image 
        src={assets.location_icon} 
        alt="location" 
        className="w-4 invert" 
      />
    ) : (
      /* Fallback icon or div so the layout doesn't collapse */
      <div className="w-4 h-4 bg-blue-400/20 rounded-full" />
    )}
  </div>
  <span className="text-sm md:text-base">Nairobi, Kenya</span>
</div>
            </div>
          </motion.div>

          {/* Social Links Tile */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className='p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-around'
          >
            {assets.github_icon && (
              <a href="https://github.com/mashadesignworld" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition group">
                 <Image src={assets.github_icon} alt="GitHub" className="w-6 invert opacity-60 group-hover:opacity-100 transition-opacity" />
                 <span className="text-[10px] uppercase font-bold tracking-tighter">GitHub</span>
              </a>
            )}

            {assets.linkedin_icon && (
              <a href="https://linkedin.com/in/kevin-macharia-584b7861" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition group">
                 <Image src={assets.linkedin_icon} alt="LinkedIn" className="w-6 invert opacity-60 group-hover:opacity-100 transition-opacity" />
                 <span className="text-[10px] uppercase font-bold tracking-tighter">LinkedIn</span>
              </a>
            )}

            {assets.twitter_icon && (
              <a href="https://twitter.com/yourusername" target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition group">
                 <Image src={assets.twitter_icon} alt="Twitter" className="w-6 invert opacity-60 group-hover:opacity-100 transition-opacity" />
                 <span className="text-[10px] uppercase font-bold tracking-tighter">Twitter</span>
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default Contact;