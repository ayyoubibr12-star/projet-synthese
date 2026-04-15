
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Menu, X, User as UserIcon, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';
import { useStore } from '../context/StoreContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useStore();

  const navLinks = [
    { name: 'Découvrir', path: '/' },
    { name: 'Logements', path: '/explore' },
    { name: 'Devenir Hôte', path: '/become-host' },
    { name: 'À propos', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-indigo-600 rounded-lg group-hover:scale-110 transition-transform shadow-lg shadow-indigo-200">
              <Home className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-gray-900 tracking-tight">Demeure</span>
          </Link>

          <div className="hidden md:flex items-center">
            <div className="flex items-center space-x-8 mr-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-sm font-semibold transition-all hover:scale-105",
                    isActive(link.path) ? "text-indigo-600" : "text-gray-600 hover:text-indigo-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="h-6 w-px bg-gray-200 mx-2"></div>

            {user ? (
              <div className="flex items-center gap-4 ml-6">
                <Link to="/profile" className="flex items-center gap-2 group">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 overflow-hidden group-hover:ring-2 ring-indigo-500 transition-all">
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-sm font-bold text-gray-700 group-hover:text-indigo-600 transition-colors">{user.name}</span>
                </Link>
                <button 
                  onClick={() => logout()}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title="Déconnexion"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="ml-6 px-6 py-2.5 bg-indigo-600 text-white rounded-full text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2"
              >
                <UserIcon className="w-4 h-4" />
                Se connecter
              </Link>
            )}
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="px-6 py-8 space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block text-xl font-bold",
                    isActive(link.path) ? "text-indigo-600" : "text-gray-900 hover:text-indigo-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-gray-100 w-full"></div>
              {user ? (
                <div className="space-y-6">
                  <Link
                    to="/profile"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3"
                  >
                    <img src={user.avatar} className="w-10 h-10 rounded-full" alt="" />
                    <span className="text-xl font-bold text-gray-900">{user.name}</span>
                  </Link>
                  <button 
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="w-full py-4 text-red-500 font-bold border-2 border-red-500 rounded-2xl flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-5 h-5" />
                    Se déconnecter
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-center block shadow-lg shadow-indigo-100"
                >
                  Se connecter
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
