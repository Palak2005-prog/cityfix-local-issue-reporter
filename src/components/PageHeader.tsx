import React from 'react';
import { motion } from 'motion/react';

interface PageHeaderProps {
  imageSrc?: string;
  videoSrc?: string;
  titleTop: string | React.ReactNode;
  titleBottom?: string | React.ReactNode;
  description?: string;
  icon?: React.ReactNode;
}

export default function PageHeader({ imageSrc, videoSrc, titleTop, titleBottom, description, icon }: PageHeaderProps) {
  return (
    <section className="relative -mx-4 sm:-mx-8 -mt-8 md:-mt-12 mb-12 p-8 md:p-12 overflow-hidden rounded-b-3xl sm:rounded-3xl border-b sm:border border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
      <div className="absolute inset-0 z-0 bg-zinc-950">
        {videoSrc ? (
          <motion.video 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.4 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </motion.video>
        ) : (
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src={imageSrc} 
            alt="Background"
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent"></div>
        <div className="absolute inset-0 bg-fuchsia-900/10 mix-blend-color animate-gradient-x bg-gradient-to-r from-fuchsia-900/20 via-violet-900/20 to-cyan-900/20"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto pt-6 pb-2">
        {icon && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="mb-6 flex justify-center"
          >
            {icon}
          </motion.div>
        )}
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="relative will-change-transform"
        >
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-fuchsia-400 via-violet-400 to-cyan-400 leading-tight mb-2 uppercase tracking-tighter" 
            style={{ textShadow: '0 0 30px rgba(192,38,211,0.5), 0 0 70px rgba(124,58,237,0.3)' }}
          >
            {titleTop} {titleBottom && <><br /><span className="text-white drop-shadow-2xl font-display" style={{ textShadow: '0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(192,38,211,0.5)' }}>{titleBottom}</span></>}
          </motion.h1>
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight uppercase tracking-tighter absolute top-full left-0 w-full rotate-180 scale-x-[-1] opacity-40 select-none bg-clip-text bg-gradient-to-tr from-fuchsia-400 to-violet-600 text-transparent pointer-events-none font-display" 
            style={{ 
              WebkitMaskImage: 'linear-gradient(to top, transparent 40%, black 100%)',
              maskImage: 'linear-gradient(to top, transparent 40%, black 100%)',
              filter: 'blur(4px) drop-shadow(0 0 15px rgba(192,38,211,0.6))'
            }}
            aria-hidden="true"
          >
            {titleTop} {titleBottom && <><br /><span className="text-white">{titleBottom}</span></>}
          </motion.h1>
        </motion.div>

        {description && (
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-zinc-300 text-sm md:text-base max-w-2xl leading-relaxed mb-2 mt-10 font-medium bg-zinc-950/50 backdrop-blur-sm p-4 rounded-xl border border-white/5"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
