"use client";
import { workData, assets } from '../../../assets/assets';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';

const ProjectDetails = () => {
  const { id } = useParams();
  const project = workData.find((p) => p.id === id);

  if (!project) return <div className="text-white text-center py-20">Project not found.</div>;

  const displayImage = typeof project.bgImage === 'string' ? project.bgImage : project.bgImage.src;

  return (
    <div className='bg-[#030712] min-h-screen text-white pb-24'>
      
      {/* 1. Refined Hero (No large BG image here) */}
      <div className="relative w-full pt-32 pb-16 px-[12%] bg-gradient-to-b from-blue-900/10 to-[#030712]">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter">
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-3">
            {project.tags?.map((tag, i) => (
              <span key={i} className="px-4 py-1 bg-blue-600/10 border border-blue-500/20 rounded-full text-[10px] text-blue-400 font-bold uppercase tracking-widest">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 2. Content Grid */}
      <div className="px-[12%] grid grid-cols-1 lg:grid-cols-3 gap-16">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* NEW: Featured Project Image (Smaller & Contained) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <Image 
              src={displayImage} 
              alt={project.title} 
              fill 
              priority
              unoptimized={typeof project.bgImage === 'string'}
              className="object-cover"
            />
          </motion.div>

          <section>
            <h3 className="text-blue-400 uppercase tracking-widest text-xs font-bold mb-4">Overview</h3>
            <p className="text-gray-300 text-lg leading-relaxed font-Ovo">
              {project.fullDescription}
            </p>
          </section>

          {/* Technical Sections */}
          <section className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
              Technical Challenge
            </h3>
            <p className="text-gray-400 italic mb-8">"{project.challenges}"</p>
            
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              The Solution
            </h3>
            <p className="text-gray-300">{project.solution}</p>
          </section>

          {/* Code Snippet */}
          {project.codeSnippet && (
            <section>
               <h3 className="text-blue-400 uppercase tracking-widest text-xs font-bold mb-6">Implementation</h3>
               <div className="bg-[#0a1120] border border-white/10 rounded-2xl p-6 font-mono text-sm overflow-x-auto shadow-2xl">
                  <pre className="text-cyan-400">
                    <code>{project.codeSnippet}</code>
                  </pre>
               </div>
            </section>
          )}
        </div>

        {/* Right Column: Sidebar */}
        <div className="space-y-8">
           <div className="p-8 rounded-3xl bg-blue-600/5 border border-blue-500/10 sticky top-24">
              <h4 className="font-bold text-white mb-6 uppercase text-[10px] tracking-[0.2em]">Project Links</h4>
              <a 
                href={project.url} 
                target='_blank' 
                rel="noopener noreferrer"
                className="block py-4 px-6 bg-blue-600 rounded-2xl text-center font-bold hover:bg-blue-500 transition-all text-sm"
              >
                Live Demo
              </a>
             <a 
  href="mailto:njugunak.kevin@gmail.com?subject=Request Access: Signature Intelligence" 
  className="block py-4 px-6 border border-white/10 rounded-2xl text-center font-bold mt-4 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-sm text-gray-400 hover:text-white"
>
  Private Repository — Request Access
</a>

              <div className="mt-10 pt-10 border-t border-white/5">
                <h4 className="font-bold text-white mb-4 uppercase text-[10px] tracking-[0.2em]">Stack Used</h4>
                <ul className="space-y-3 text-gray-400 text-sm">
                  <li>• Laravel (Shared DB)</li>
                  <li>• Next.js 16</li>
                  <li>• Prisma ORM</li>
                  <li>• Redux Toolkit</li>
                </ul>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default ProjectDetails;