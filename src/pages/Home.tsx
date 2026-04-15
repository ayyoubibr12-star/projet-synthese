
import { useState, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  Star, 
  ChevronRight,
  Home as HomeIcon,
  Building,
  TreePine,
  Palmtree,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { PropertyType, Property, CATEGORIES } from '../types';
import { cn } from '../utils/cn';
import { useStore } from '../context/StoreContext';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState<PropertyType>('Tous');
  const { properties } = useStore();
  const navigate = useNavigate();
  const [searchCity, setSearchCity] = useState('');

  const filteredProperties = useMemo(() => {
    if (activeCategory === 'Tous') return properties.slice(0, 6);
    return properties.filter(p => p.type === activeCategory).slice(0, 6);
  }, [properties, activeCategory]);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Building': return <Building className="w-5 h-5" />;
      case 'Palmtree': return <Palmtree className="w-5 h-5" />;
      case 'TreePine': return <TreePine className="w-5 h-5" />;
      default: return <HomeIcon className="w-5 h-5" />;
    }
  };

  const handleSearch = () => {
    navigate(`/explore?city=${searchCity}`);
  };

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.15),transparent_60%)]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight"
          >
            Trouvez votre <span className="text-indigo-600">prochain séjour</span> mémorable.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto mb-12"
          >
            Réservez des maisons uniques, des appartements chics et des villas de rêve pour une semaine ou plus partout dans le monde.
          </motion.p>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto bg-white p-2 rounded-2xl shadow-2xl border border-gray-100 flex flex-col md:flex-row gap-2"
          >
            <div className="flex-1 flex items-center px-4 py-3 gap-3 border-b md:border-b-0 md:border-r border-gray-100">
              <MapPin className="text-indigo-600 w-5 h-5 shrink-0" />
              <div className="text-left w-full">
                <p className="text-xs font-bold text-gray-400 uppercase">Destination</p>
                <input 
                  type="text" 
                  placeholder="Où allez-vous ?" 
                  value={searchCity}
                  onChange={(e) => setSearchCity(e.target.value)}
                  className="bg-transparent border-none p-0 focus:ring-0 text-gray-900 font-medium placeholder:text-gray-400 w-full" 
                />
              </div>
            </div>
            
            <div className="flex-1 flex items-center px-4 py-3 gap-3 border-b md:border-b-0 md:border-r border-gray-100">
              <Calendar className="text-indigo-600 w-5 h-5 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-bold text-gray-400 uppercase">Dates</p>
                <button className="text-gray-900 font-medium">Ajouter des dates</button>
              </div>
            </div>

            <div className="flex-1 flex items-center px-4 py-3 gap-3">
              <Users className="text-indigo-600 w-5 h-5 shrink-0" />
              <div className="text-left">
                <p className="text-xs font-bold text-gray-400 uppercase">Voyageurs</p>
                <button className="text-gray-900 font-medium">Qui participe ?</button>
              </div>
            </div>

            <button 
              onClick={handleSearch}
              className="bg-indigo-600 text-white p-4 rounded-xl hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 font-bold md:px-8"
            >
              <Search className="w-5 h-5" />
              <span>Rechercher</span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Destinations Populaires</h2>
            <p className="text-gray-500 mt-2">Découvrez les lieux les plus prisés du moment.</p>
          </div>
          <Link to="/explore" className="text-indigo-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            Voir tout <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {['Paris', 'Nice', 'Chamonix', 'Marrakech'].map((city, idx) => (
            <Link 
              key={city} 
              to={`/explore?city=${city}`}
              className="group relative h-64 rounded-3xl overflow-hidden shadow-lg"
            >
              <img 
                src={`https://images.unsplash.com/photo-${idx === 0 ? '1502602898657-3e91760cbb34' : idx === 1 ? '1533106497176-45ae19e68ba2' : idx === 2 ? '1520114878147-3a17008a16be' : '1582268611958-ebfd161ef9cf'}?auto=format&fit=crop&q=80&w=600`} 
                alt={city}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold">{city}</h3>
                <p className="text-white/80 text-sm">Découvrir les propriétés</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories & Properties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex items-center justify-between mb-8 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all whitespace-nowrap border-2",
                  activeCategory === cat.name 
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-200" 
                    : "bg-white text-gray-500 border-gray-100 hover:border-indigo-100 hover:bg-gray-50"
                )}
              >
                {getIcon(cat.iconName)}
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Nos pépites</h2>
            <p className="text-gray-500 mt-2">Une sélection triée sur le volet pour votre confort.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProperties.map((property) => (
              <PropertyCardComponent key={property.id} property={property} />
            ))}
          </AnimatePresence>
        </div>
        
        <div className="mt-12 text-center">
          <Link 
            to="/explore" 
            className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-gray-800 transition-all gap-2"
          >
            Explorer tout le catalogue
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-indigo-600 rounded-[3rem] p-8 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.2),transparent_70%)]" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Prêt pour l'aventure ?</h2>
              <p className="text-indigo-100 text-xl max-w-lg">Inscrivez-vous à notre newsletter pour recevoir des offres exclusives et des inspirations de voyage.</p>
            </div>
            <div className="w-full lg:w-auto">
              <div className="flex flex-col sm:flex-row gap-3 bg-white/10 p-2 rounded-3xl backdrop-blur-md border border-white/20">
                <input 
                  type="email" 
                  placeholder="votre@email.com" 
                  className="bg-transparent text-white placeholder:text-indigo-200 px-6 py-4 focus:outline-none flex-grow"
                />
                <button className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold hover:bg-indigo-50 transition-colors">
                  S'abonner
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const PropertyCardComponent = ({ property }: { property: Property }) => {
  const { toggleFavorite, favorites } = useStore();
  const isFavorite = favorites.includes(property.id);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={`/property/${property.id}`}>
          <img 
            src={property.image} 
            alt={property.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        <div className="absolute top-4 left-4">
          <span className="px-4 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-xs font-bold text-indigo-600 uppercase tracking-wider">
            {property.type}
          </span>
        </div>
        <button 
          onClick={() => toggleFavorite(property.id)}
          className={cn(
            "absolute top-4 right-4 p-2.5 backdrop-blur-md rounded-full transition-all border",
            isFavorite 
              ? "bg-red-500 text-white border-red-500" 
              : "bg-black/20 text-white border-white/20 hover:bg-white/40"
          )}
        >
          <Star className={cn("w-5 h-5", isFavorite && "fill-current")} />
        </button>
      </div>
      
      <div className="p-6">
        <Link to={`/property/${property.id}`}>
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-xl text-gray-900 group-hover:text-indigo-600 transition-colors">{property.title}</h3>
            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-bold text-yellow-700">{property.rating}</span>
            </div>
          </div>
          <p className="text-gray-500 text-sm mb-6 flex items-center gap-1">
            <MapPin className="w-4 h-4 text-indigo-600" /> {property.location}
          </p>
          <div className="flex items-center gap-6 text-gray-600 text-sm mb-6 border-b border-gray-100 pb-6">
            <span className="flex items-center gap-2"><Users className="w-4 h-4 text-indigo-600" /> {property.guests} pers.</span>
            <span className="flex items-center gap-2"><HomeIcon className="w-4 h-4 text-indigo-600" /> {property.beds} ch.</span>
          </div>
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-3xl font-extrabold text-indigo-600">{property.pricePerWeek}€</span>
            <span className="text-gray-400 text-sm font-medium"> / semaine</span>
          </div>
          <Link to={`/property/${property.id}`} className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
            <ChevronRight className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
