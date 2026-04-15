
import { Home, Globe, Share2, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-indigo-600 rounded-lg group-hover:scale-110 transition-transform">
                <Home className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-gray-900 tracking-tight">Demeure</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Réservez des séjours inoubliables dans des propriétés uniques à travers le monde. Nous connectons les voyageurs avec les meilleurs hôtes pour des expériences authentiques.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:border-indigo-600 transition-all">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:border-indigo-600 transition-all">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-indigo-600 hover:border-indigo-600 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Plateforme</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li><Link to="/explore" className="hover:text-indigo-600 transition-colors">Explorer</Link></li>
              <li><Link to="/become-host" className="hover:text-indigo-600 transition-colors">Devenir Hôte</Link></li>
              <li><Link to="/about" className="hover:text-indigo-600 transition-colors">À propos</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link></li>
              <li><Link to="/blog" className="hover:text-indigo-600 transition-colors">Blog & Conseils</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Support</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Centre d'aide</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Annulation</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Sécurité</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-indigo-600 transition-colors">Conditions d'utilisation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-500 text-sm font-medium">
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-indigo-600" />
                <span>123 Avenue de Paris, 75001 Paris</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-indigo-600" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-indigo-600" />
                <span>contact@demeure.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-xs">
          <p>© 2024 Demeure SAS. Tous droits réservés.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-gray-600 transition-colors">Plan du site</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Cookies</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Accessibilité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
