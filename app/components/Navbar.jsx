"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Work", href: "/work" },
    
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-[100] flex justify-center p-6 pointer-events-none">
      <motion.div
        layout
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
            y: 0, 
            opacity: 1,
            width: isScrolled ? "fit-content" : "100%",
            maxWidth: isScrolled ? "600px" : "1200px",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
        className={`
          flex items-center justify-between px-2 sm:px-8 h-16 pointer-events-auto
          relative transition-all duration-500
          ${isScrolled 
            ? "bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.8)] rounded-full" 
            : "bg-transparent border-transparent rounded-none"}
        `}
      >
        {/* Logo */}
        <Link href="/" className="px-4 font-black text-white tracking-[0.2em] text-sm group">
          MASHA<span className="text-blue-500 group-hover:animate-pulse">.</span>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-2 relative">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onMouseEnter={() => setHoveredPath(link.name)}
              onMouseLeave={() => setHoveredPath(null)}
              className="relative px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
            >
              {link.name}
              {/* Animated Background Pill on Hover */}
              {hoveredPath === link.name && (
                <motion.span
                  layoutId="nav-hover"
                  className="absolute inset-0 bg-white/5 rounded-full -z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div className="px-2">
            <Link 
            href="/#contact"
            className="group relative inline-flex items-center justify-center px-6 py-2 overflow-hidden font-bold rounded-full"
            >
                <span className="absolute inset-0 w-full h-full transition duration-300 ease-out opacity-0 bg-gradient-to-br from-blue-600 to-purple-600 group-hover:opacity-100"></span>
                {/* Default state button */}
                <span className={`
                    absolute inset-0 w-full h-full border 
                    ${isScrolled ? "border-white/20" : "border-white/40"} 
                    rounded-full
                `}></span>
                <span className="relative text-[10px] uppercase tracking-[0.2em] text-white group-hover:text-white">
                    Start a Project
                </span>
            </Link>
        </div>
      </motion.div>
    </nav>
  );
}