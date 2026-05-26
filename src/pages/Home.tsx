import React from 'react';
import { ArrowRight, AlertTriangle, Droplet, MapPin, Activity, Trash2, Lightbulb, Clock, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const RECENT_ISSUES = [
  { id: 'REQ-8024', type: 'road damage', title: 'Broken road in Street No 1', time: '10 MINS AGO', status: 'Reported', color: 'zinc' },
  { id: 'REQ-8023', type: 'water leakage', title: 'Water leakage in Ward 5', time: '25 MINS AGO', status: 'In Progress', color: 'blue' },
  { id: 'REQ-8022', type: 'garbage', title: 'Illegal dumping near Central Park', time: '1 HR AGO', status: 'Reported', color: 'zinc' },
  { id: 'REQ-8021', type: 'street light out', title: 'Street light out on 5th Ave', time: '2 HRS AGO', status: 'Resolved', color: 'green' },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Resident",
    text: "Reported a deep pothole on Main Street and it was patched within 48 hours. The live tracking feature is exactly what our city needed.",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Local Business Owner",
    text: "A massive water leak was flooding the street near my shop. Used CityFix, and the Water Dept was there in under an hour. Unprecedented response time.",
  },
  {
    id: 3,
    name: "Ananya Desai",
    role: "Community Organizer",
    text: "The transparency is game-changing. No more black holes when reporting issues to the council. You see exactly who is handling it and when.",
  }
];

const STICKERS = [
  { text: "🚧 Road Work", color: "bg-amber-500/10 text-amber-500 border-amber-500/30" },
  { text: "💧 Water Leak", color: "bg-blue-500/10 text-blue-400 border-blue-500/30" },
  { text: "🔌 Power Outage", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30" },
  { text: "🛣️ Pothole", color: "bg-zinc-500/10 text-zinc-400 border-zinc-500/30" },
  { text: "⚠️ Hazard", color: "bg-red-500/10 text-red-500 border-red-500/30" },
  { text: "🚯 Illegal Dumping", color: "bg-green-500/10 text-green-500 border-green-500/30" },
  { text: "🚦 Broken Light", color: "bg-orange-500/10 text-orange-400 border-orange-500/30" },
  { text: "🌳 Downed Tree", color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/30" },
  { text: "🏗️ Construction", color: "bg-cyan-500/10 text-cyan-500 border-cyan-500/30" },
];

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative -mx-4 sm:-mx-8 -mt-8 md:-mt-12 bg-zinc-950 mb-0 p-8 md:p-16 lg:p-24 overflow-hidden rounded-b-3xl sm:rounded-3xl border-b sm:border border-zinc-800 shadow-[0_0_40px_rgba(255,255,255,0.8)]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 bg-zinc-950 overflow-hidden">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?q=80&w=2000&auto=format&fit=crop" 
            alt="Aesthetic city at night"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent"></div>
          <div className="absolute inset-0 bg-blue-900/10 mix-blend-color animate-gradient-x bg-gradient-to-r from-blue-900/10 via-purple-900/10 to-blue-900/10"></div>
          
          {/* Floating Background Effects */}
          <motion.div 
            animate={{ y: [0, -30, 0], x: [0, 20, 0], opacity: [0.1, 0.3, 0.1] }} 
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-screen filter blur-[80px] z-0 pointer-events-none"
          />
          <motion.div 
            animate={{ y: [0, 40, 0], x: [0, -30, 0], opacity: [0.1, 0.2, 0.1] }} 
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500 rounded-full mix-blend-screen filter blur-[100px] z-0 pointer-events-none"
          />

          {/* Grid Overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGRlZnM+PG1hc2sgaWQ9Im0iPjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik00MCAwSDB2NDBoNDB6IiBmaWxsPSIjMDAwIi8+PC9tYXNrPjwvZGVmcz48cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvc3ZnPg==')] opacity-20 mix-blend-overlay"></div>

          {/* HUD Elements */}
          <div className="absolute top-6 left-6 font-mono text-[10px] text-cyan-500/70 tracking-widest pointer-events-none space-y-1 hidden md:block">
            <p>SYS.CORE.V2.04 // ONLINE</p>
            <p>DATA_STREAM: CONNECTED</p>
            <div className="w-16 h-px bg-cyan-500/50 mt-2"></div>
            <motion.div 
              animate={{ opacity: [1, 0.2, 1] }} 
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-1 w-2 h-2 bg-fuchsia-500 rounded-full shadow-[0_0_8px_#d946ef]"
            />
          </div>
          
          <div className="absolute bottom-6 right-6 font-mono text-[10px] text-zinc-500 tracking-widest text-right pointer-events-none hidden md:block">
            <p>SENSORS ACTIVE: 4,021</p>
            <p>LAT: 34.0522 N / LONG: 118.2437 W</p>
            <div className="w-24 h-px bg-zinc-700 ml-auto mt-2 relative overflow-hidden">
              <motion.div 
                initial={{ x: -100 }}
                animate={{ x: 100 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-y-0 left-0 w-8 bg-zinc-300"
              />
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto pt-8 pb-4">
          <motion.div
            animate={{ y: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative will-change-transform"
          >
            {/* Main Text */}
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-fuchsia-400 via-cyan-400 to-violet-500 leading-tight mb-2 uppercase tracking-tighter" 
              style={{ textShadow: '0 0 40px rgba(192,38,211,0.5), 0 0 80px rgba(59,130,246,0.3)' }}
            >
              Report. Resolve.<br />
              <span className="text-white drop-shadow-2xl" style={{ textShadow: '0 0 30px rgba(255,255,255,0.8), 0 0 50px rgba(34,211,238,0.5)' }}>Reform.</span>
            </motion.h1>
            {/* Reflection Text */}
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight uppercase tracking-tighter absolute top-full left-0 w-full rotate-180 scale-x-[-1] opacity-40 select-none bg-clip-text bg-gradient-to-tr from-fuchsia-400 to-violet-600 text-transparent pointer-events-none" 
              style={{ 
                WebkitMaskImage: 'linear-gradient(to top, transparent 40%, black 100%)',
                maskImage: 'linear-gradient(to top, transparent 40%, black 100%)',
                filter: 'blur(4px) drop-shadow(0 0 15px rgba(192,38,211,0.6))'
              }}
              aria-hidden="true"
            >
              Report. Resolve.<br />
              <span className="text-white">Reform.</span>
            </motion.h1>
          </motion.div>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-zinc-300 text-lg md:text-xl max-w-2xl leading-relaxed mb-10 mt-16 font-medium bg-zinc-950/40 backdrop-blur-sm p-4 rounded-xl border border-white/5"
          >
            The central hub for documenting local infrastructure issues. Water leaks, road damages, and civic hazards. Secure, tracked, and effective.
          </motion.p>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-5 w-full justify-center"
          >
            <Link to="/report-issue" className="px-8 py-4 rounded-full font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-2 group relative overflow-hidden bg-gradient-to-r from-fuchsia-600 to-fuchsia-500 hover:from-fuchsia-500 hover:to-fuchsia-400 text-white transition-all shadow-[0_0_20px_rgba(192,38,211,0.6)] hover:shadow-[0_0_35px_rgba(192,38,211,0.8)] border border-fuchsia-400/50 hover:-translate-y-1">
              <span className="relative z-10 flex items-center gap-2">Submit Request</span>
            </Link>
            <Link to="/issues" className="px-8 py-4 rounded-full font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-2 group text-zinc-300 hover:text-white transition-all bg-zinc-900/60 backdrop-blur border border-cyan-500/50 hover:border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:bg-zinc-800/80 hover:shadow-[0_0_25px_rgba(34,211,238,0.4)]">
              View Reports
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-cyan-400" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Sliding Stickers Marquee */}
      <section className="-mx-4 sm:-mx-8 overflow-hidden py-6 mb-12 flex relative border-y border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#09090b] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#09090b] to-transparent z-10 pointer-events-none"></div>
        
        <div className="flex w-max animate-marquee">
          {[...STICKERS, ...STICKERS, ...STICKERS].map((sticker, i) => (
            <div 
              key={i} 
              className={`flex items-center justify-center whitespace-nowrap px-5 py-2.5 mx-3 rounded-full border text-sm md:text-base font-bold shadow-lg transform transition-all hover:scale-110 hover:-rotate-3 cursor-pointer ${sticker.color}`}
            >
              {sticker.text}
            </div>
          ))}
        </div>
      </section>

      {/* Stats/Highlight Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Droplet, title: 'Water Leakage', desc: 'Track ruptured pipes and main breaks to minimize resource loss.', color: 'blue' },
          { icon: MapPin, title: 'Potholes', desc: 'Report deep potholes, sinkholes, and dangerous pavement sections.', color: 'amber' },
          { icon: Lightbulb, title: 'Broken Lights', desc: 'Flag malfunctioning streetlights and unlit public walkways.', color: 'yellow' },
          { icon: Trash2, title: 'Garbage', desc: 'Report illegal dumping and overflowing public waste bins.', color: 'emerald' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className={`bg-zinc-900/80 border border-zinc-800 hover:border-${stat.color}-500/50 p-6 rounded-2xl flex flex-col items-start text-left transition-all shadow-lg hover:shadow-${stat.color}-500/20 backdrop-blur-sm`}
          >
            <div className={`w-12 h-12 rounded-xl bg-${stat.color}-500/20 border border-${stat.color}-500/30 flex items-center justify-center mb-5 text-${stat.color}-400 shadow-[0_0_15px_currentColor] group-hover:scale-110 transition-transform`}>
              <stat.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{stat.title}</h3>
            <p className="text-sm text-zinc-400">{stat.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Latest Reported Issues */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-wide">Latest Reports</h2>
          <Link to="/issues" className="text-xs md:text-sm font-bold text-blue-400 hover:text-blue-300 uppercase tracking-widest flex items-center gap-1 group">
            View Live Feed <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {RECENT_ISSUES.map((issue, i) => (
            <motion.div 
              key={issue.id} 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`group bg-zinc-900 border-l-4 p-5 rounded-r-lg shadow-lg flex flex-col hover:bg-zinc-800 transition-all ${
              issue.color === 'blue' ? 'border-blue-600' :
              issue.color === 'green' ? 'border-green-600 opacity-70 hover:opacity-100' :
              issue.color === 'red' ? 'border-red-600' : 'border-zinc-500'
            }`}>
              <div className="flex justify-between items-start mb-3">
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                  issue.color === 'blue' ? 'bg-blue-600/20 text-blue-400' :
                  issue.color === 'green' ? 'bg-green-600/20 text-green-400' : 'bg-zinc-800 text-zinc-400'
                }`}>
                  {issue.type}
                </span>
                <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono shrink-0">
                  <Clock size={10} />
                  {issue.time}
                </div>
              </div>
              <h3 className="text-white font-bold text-sm mb-2">{issue.title}</h3>
              <p className="text-[10px] text-zinc-400 font-mono mt-auto pt-2">ID: {issue.id} • {issue.status}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* User Testimonials */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-wide flex items-center gap-3">
            <Quote className="text-blue-500" size={28} /> Community Feedback
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, i) => (
            <motion.div 
              key={testimonial.id} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-zinc-900 border border-zinc-800 p-6 rounded-lg relative hover:border-zinc-700 transition-colors flex flex-col"
            >
              <Quote className="text-zinc-800/50 absolute top-4 right-4 pointer-events-none" size={60} />
              <p className="text-zinc-300 text-sm leading-relaxed mb-6 relative z-10 font-medium">"{testimonial.text}"</p>
              <div className="mt-auto border-t border-zinc-800 pt-4 flex flex-col">
                <span className="font-bold text-white text-sm uppercase">{testimonial.name}</span>
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest">{testimonial.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-fuchsia-600 via-violet-600 to-cyan-500 p-1 rounded-2xl shadow-[0_0_40px_rgba(192,38,211,0.3)] hover:shadow-[0_0_60px_rgba(34,211,238,0.4)] transition-shadow duration-500"
      >
        <div className="bg-zinc-950/90 backdrop-blur-md p-8 md:p-12 rounded-xl relative overflow-hidden flex flex-col items-start">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute -right-20 -top-20 opacity-20 pointer-events-none"
          >
            <div className="w-[400px] h-[400px] bg-gradient-to-r from-fuchsia-500 to-cyan-500 rounded-full mix-blend-screen filter blur-[80px]" />
          </motion.div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 p-8 opacity-10 pointer-events-none mix-blend-plus-lighter">
            <AlertTriangle size={300} className="text-fuchsia-400" />
          </div>
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl font-black text-white mb-4 uppercase font-display bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-400">See an issue?<br/><span className="text-fuchsia-400">Don't wait.</span></h2>
            <p className="text-zinc-300 mb-8 text-lg font-medium">
              Rapid reporting helps utility services dispatch crews immediately, saving resources and preventing further infrastructure degradation.
            </p>
            <Link to="/report-issue" className="bg-white text-zinc-950 px-8 py-4 inline-flex rounded-full font-bold uppercase tracking-widest text-sm shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 hover:bg-fuchsia-50 transition-all">
              Report Issue Now
            </Link>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
