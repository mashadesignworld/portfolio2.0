"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link"; // Always use Link for Next.js navigation

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname(); 

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Updated hrefs to include the forward slash
  const navLinks = [
    { name: "Work", href: "/#work" },
    { name: "Stack", href: "/#about" }, // Matching your old 'about' id
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-[100] flex justify-center p-6 pointer-events-none">
      <motion.div
        initial={{ y: -100 }}
        animate={{ 
            y: 0,
            width: isScrolled ? "500px" : "100%", // Slightly wider to fit links
            borderRadius: isScrolled ? "999px" : "0px"
        }}
        className={`
          flex items-center justify-between px-8 h-14 pointer-events-auto
          transition-all duration-500
          ${isScrolled 
            ? "bg-[#030712]/80 backdrop-blur-xl border border-white/10 shadow-2xl" 
            : "bg-transparent border-transparent"}
        `}
      >
        <Link href="/" className="font-bold text-white tracking-tighter">
          MASHA DESIGNS<span className="text-blue-500">.</span>
        </Link>
        
        <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link 
          href="/#contact"
          className="bg-white text-black text-[10px] font-bold px-5 py-2 rounded-full uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all transform hover:scale-105"
        >
          Contact
        </Link>
      </motion.div>
    </nav>
  );
}