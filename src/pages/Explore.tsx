
import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Star, 
  ChevronRight,
  Home as HomeIcon,
  Users,
  SlidersHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PropertyType, Property, CATEGORIES } from '../types';
import { cn } from '../utils/cn';
import { useStore } from '../context/StoreContext';

const Explore = () => {
  const [searchParams] = useSearchParams();
  const cityQuery = searchParams.get('city') || '';
  const { properties } = useStore();
  
  const [activeCategory, setActiveCategory] = useState<PropertyType>('Tous');
  const [searchQuery, setSearchQuery] = useState(cityQuery);
  const [priceRange, setPriceRange] = useState<number>(2000);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProperties = useMemo(() => {
    return properties.filter(p => {
      const matchesCategory = activeCategory === 'Tous' || p.type === activeCategory;
      const matchesSearch = p.location.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = p.pricePerWeek <= priceRange;
      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [properties, activeCategory, searchQuery, priceRange]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-8">
          <div className="w-full md:w-1/2 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Rechercher une destination, un nom..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-6 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm hover:bg-gray-50 transition-all font-bold text-gray-700"
          >
            <SlidersHorizontal className="w-5 h-5" />
            Filtres
          </button>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white border border-gray-200 rounded-3xl p-6 mb-8 shadow-sm overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-widest">Type de logement</h4>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.name}
                        onClick={() => setActiveCategory(cat.name)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-sm font-bold transition-all border",
                          activeCategory === cat.name 
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-md" 
                            : "bg-white text-gray-500 border-gray-100 hover:border-indigo-100"
                        )}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-widest">Budget par semaine</h4>
                  <div className="space-y-4">
                    <input 
                      type="range" 
                      min="0" 
                      max="2000" 
                      step="50"
                      value={priceRange}
                      onChange={(e) => setPriceRange(parseInt(e.target.value))}
                      className="w-full accent-indigo-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-sm font-bold text-gray-600">
                      <span>0€</span>
                      <span>{priceRange}€ max</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-end">
                  <button 
                    onClick={() => {
                      setActiveCategory('Tous');
                      setSearchQuery('');
                      setPriceRange(2000);
                    }}
                    className="w-full py-3 text-indigo-600 font-bold hover:bg-indigo-50 rounded-xl transition-colors"
                  >
                    Réinitialiser tout
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Explorer le monde</h2>
            <p className="text-gray-500 mt-2">{filteredProperties.length} séjours disponibles selon vos critères.</p>
          </div>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProperties.map((property) => (
                <PropertyCardComponent key={property.id} property={property} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Aucun résultat trouvé</h3>
            <p className="text-gray-500 max-w-sm mx-auto">Essayez de modifier vos filtres ou votre recherche pour trouver votre bonheur.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const PropertyCardComponent = ({ property }: { property: Property }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
    >
      <Link to={`/property/${property.id}`}>
        <div className="relative aspect-[16/11] overflow-hidden">
          <img 
            src={property.image} 
            alt={property.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
              {property.type}
            </span>
          </div>
        </div>
        
        <div className="p-5">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-indigo-600 transition-colors truncate">{property.title}</h3>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
              <span className="text-xs font-bold">{property.rating}</span>
            </div>
          </div>
          <p className="text-gray-400 text-xs mb-4 flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {property.location}
          </p>
          <div className="flex items-center gap-4 text-gray-500 text-xs mb-4">
            <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> {property.guests}</span>
            <span className="flex items-center gap-1.5"><HomeIcon className="w-3.5 h-3.5" /> {property.beds} lits</span>
          </div>
          <div className="flex items-center justify-between border-t border-gray-50 pt-4">
            <div>
              <span className="text-xl font-extrabold text-indigo-600">{property.pricePerWeek}€</span>
              <span className="text-gray-400 text-[10px] font-medium uppercase tracking-tighter"> / sem</span>
            </div>
            <div className="w-8 h-8 flex items-center justify-center bg-gray-50 text-gray-400 rounded-full group-hover:bg-indigo-600 group-hover:text-white transition-all">
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default Explore;
