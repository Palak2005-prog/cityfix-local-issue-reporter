import React from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { ShieldAlert, Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out: ', error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans relative bg-zinc-950">
      <div className="fixed inset-0 z-[1] pointer-events-none bg-noise mix-blend-overlay opacity-30"></div>
      <nav className="h-20 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-fuchsia-600 to-cyan-500 rounded flex items-center justify-center shadow-[0_0_15px_rgba(192,38,211,0.4)] relative overflow-hidden">
            <div className="absolute inset-0 bg-white/20 mix-blend-overlay"></div>
            <ShieldAlert size={20} className="text-white relative z-10" />
          </div>
          <span className="text-2xl font-black tracking-tight text-white italic font-display">City<span className="text-fuchsia-400">Fix</span></span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          <NavLink to="/" className={({isActive}) => isActive ? 'text-blue-400 border-b-2 border-blue-400 pb-1' : 'text-zinc-400 hover:text-white transition-colors pb-1'}>HOME</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'text-blue-400 border-b-2 border-blue-400 pb-1' : 'text-zinc-400 hover:text-white transition-colors pb-1'}>ABOUT</NavLink>
          <NavLink to="/issues" className={({isActive}) => isActive ? 'text-blue-400 border-b-2 border-blue-400 pb-1' : 'text-zinc-400 hover:text-white transition-colors pb-1'}>LIVE FEED</NavLink>
          <NavLink to="/faq" className={({isActive}) => isActive ? 'text-blue-400 border-b-2 border-blue-400 pb-1' : 'text-zinc-400 hover:text-white transition-colors pb-1'}>FAQ</NavLink>
          {isAdmin && (
            <NavLink to="/dashboard" className={({isActive}) => isActive ? 'text-blue-400 border-b-2 border-blue-400 pb-1' : 'text-zinc-400 hover:text-white transition-colors pb-1'}>DASHBOARD</NavLink>
          )}
          
          <div className="ml-4 flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-zinc-400 text-xs flex items-center gap-1 font-mono">
                  <UserIcon size={14} className="text-blue-400" />
                  {user.email}
                </span>
                <button 
                  onClick={handleLogout}
                  className="text-zinc-400 hover:text-white transition-colors flex items-center gap-1 text-xs"
                >
                  <LogOut size={16} /> LOGOUT
                </button>
              </div>
            ) : (
              <NavLink to="/auth" className="text-zinc-400 hover:text-white transition-colors font-bold text-xs flex items-center gap-1">
                <UserIcon size={16} /> LOGIN
              </NavLink>
            )}
            
            <NavLink to="/report-issue" className="bg-gradient-to-r from-fuchsia-600 to-fuchsia-500 text-white px-6 py-2.5 rounded-full font-bold shadow-[0_0_15px_rgba(192,38,211,0.4)] hover:shadow-[0_0_25px_rgba(192,38,211,0.6)] hover:-translate-y-0.5 transition-all outline outline-1 outline-fuchsia-400/50">
              REPORT ISSUE
            </NavLink>
          </div>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-lg text-zinc-400 hover:text-white transition-colors">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex flex-col gap-4">
          <NavLink onClick={() => setIsOpen(false)} to="/" className={({isActive}) => isActive ? 'text-blue-400 font-bold' : 'text-zinc-400 font-medium'}>HOME</NavLink>
          <NavLink onClick={() => setIsOpen(false)} to="/about" className={({isActive}) => isActive ? 'text-blue-400 font-bold' : 'text-zinc-400 font-medium'}>ABOUT</NavLink>
          <NavLink onClick={() => setIsOpen(false)} to="/issues" className={({isActive}) => isActive ? 'text-blue-400 font-bold' : 'text-zinc-400 font-medium'}>LIVE FEED</NavLink>
          <NavLink onClick={() => setIsOpen(false)} to="/faq" className={({isActive}) => isActive ? 'text-blue-400 font-bold' : 'text-zinc-400 font-medium'}>FAQ</NavLink>
          {isAdmin && (
            <NavLink onClick={() => setIsOpen(false)} to="/dashboard" className={({isActive}) => isActive ? 'text-blue-400 font-bold' : 'text-zinc-400 font-medium'}>DASHBOARD</NavLink>
          )}
          <div className="border-t border-zinc-800 pt-4 mt-2 flex flex-col gap-4">
            {user ? (
              <>
                <span className="text-zinc-400 text-xs flex items-center gap-1 font-mono">
                  <UserIcon size={14} className="text-blue-400" />
                  {user.email}
                </span>
                <button 
                  onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="text-zinc-400 text-left font-medium flex items-center gap-2"
                >
                  <LogOut size={16} /> LOGOUT
                </button>
              </>
            ) : (
              <NavLink onClick={() => setIsOpen(false)} to="/auth" className="text-zinc-400 font-medium flex items-center gap-2">
                <UserIcon size={16} /> LOGIN / SIGN UP
              </NavLink>
            )}
            <NavLink onClick={() => setIsOpen(false)} to="/report-issue" className="bg-gradient-to-r from-fuchsia-600 to-fuchsia-500 text-white px-4 py-3 rounded-full font-bold shadow-md hover:bg-fuchsia-400 text-center transition-all mt-2 uppercase shadow-[0_0_15px_rgba(192,38,211,0.4)]">
              Report Issue
            </NavLink>
          </div>
        </div>
      )}

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 lg:px-10 py-10 flex flex-col gap-10">
        <AnimatePresence mode="wait">
          <motion.div 
            key={location.pathname}
            initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.3 }}
            className="w-full flex-1 flex flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="h-12 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between px-6 lg:px-10 text-[10px] sm:text-xs font-mono tracking-widest text-zinc-500 uppercase mt-auto">
        <div className="flex gap-4 sm:gap-6">
          <span>Session: Local_DB_441</span>
          <span className="hidden sm:inline">Uptime: 99.98%</span>
        </div>
        <div className="flex gap-4 sm:gap-6">
          <span className="text-zinc-500 italic hidden sm:inline">CIVIC SERVICE PROTOCOL v2.04</span>
          <span>&copy; {new Date().getFullYear()} Metropolitan Admin</span>
        </div>
      </footer>
    </div>
  );
}
