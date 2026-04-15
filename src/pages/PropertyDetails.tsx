
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Star, 
  MapPin, 
  Home as HomeIcon, 
  Wifi, 
  Wind, 
  Waves, 
  Car, 
  ChevronLeft, 
  ShieldCheck,
  CheckCircle2,
  Heart,
  Share2,
  Calendar as CalendarIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { cn } from '../utils/cn';
import { ApiError } from '../utils/api';

const PropertyDetails = () => {
  const { id } = useParams<{ id: string }>();
  const { properties, bookProperty, toggleFavorite, favorites, user } = useStore();
  const property = properties.find(p => p.id === Number(id));
  const navigate = useNavigate();
  
  const [startDate, setStartDate] = useState('2024-07-12');
  const [endDate, setEndDate] = useState('2024-07-19');
  const [isBooked, setIsBooked] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Propriété non trouvée</h2>
          <Link to="/explore" className="text-indigo-600 font-bold hover:underline">
            Retourner à l'exploration
          </Link>
        </div>
      </div>
    );
  }

  const isFavorite = favorites.includes(property.id);

  const handleBooking = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setActionError(null);
      await bookProperty(property.id, startDate, endDate);
      setIsBooked(true);
      setTimeout(() => {
        navigate('/profile');
      }, 2000);
    } catch (err) {
      if (err instanceof ApiError) {
        setActionError(err.payload.message || 'Impossible de finaliser la reservation.');
      } else {
        setActionError('Impossible de finaliser la reservation.');
      }
    }
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      <AnimatePresence>
        {isBooked && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-12 rounded-[3rem] text-center max-w-sm"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Réservation réussie !</h2>
              <p className="text-gray-500 mb-6">Votre séjour à {property.location} est confirmé.</p>
              <p className="text-indigo-600 font-bold text-sm">Redirection vers votre profil...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link to="/explore" className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-medium transition-colors mb-6 group">
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Retour aux résultats
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{property.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-gray-900">{property.rating}</span>
                  <span className="text-gray-400">({property.reviews} avis)</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500 underline decoration-gray-300">
                  <MapPin className="w-4 h-4" />
                  <span>{property.location}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => toggleFavorite(property.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors font-bold text-sm"
              >
                <Heart className={cn("w-4 h-4", isFavorite ? "fill-red-500 text-red-500" : "text-gray-600")} />
                {isFavorite ? 'Enregistré' : 'Enregistrer'}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors font-bold text-sm">
                <Share2 className="w-4 h-4" />
                Partager
              </button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[300px] md:h-[600px] rounded-3xl overflow-hidden mb-12 shadow-2xl shadow-indigo-100/50">
          <div className="md:col-span-2 md:row-span-2">
            <img src={property.image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 cursor-pointer" alt={property.title} />
          </div>
          <div className="hidden md:block">
            <img src="https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="" />
          </div>
          <div className="hidden md:block">
            <img src="https://images.unsplash.com/photo-1522771739844-649f6d175d97?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="" />
          </div>
          <div className="hidden md:block">
            <img src="https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="" />
          </div>
          <div className="hidden md:block relative">
            <img src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover opacity-50" alt="" />
            <button className="absolute inset-0 flex items-center justify-center font-bold text-white bg-black/40 hover:bg-black/60 transition-colors">
              Afficher tout (+12)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between border-b border-gray-100 pb-8 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{property.type} entier — Hôte : Michel</h2>
                <div className="flex items-center gap-3 text-gray-600 font-medium">
                  <span>{property.guests} voyageurs</span>
                  <span>•</span>
                  <span>{property.beds} chambres</span>
                  <span>•</span>
                  <span>{property.baths} salles de bain</span>
                </div>
              </div>
              <div className="w-16 h-16 rounded-full bg-indigo-100 border-2 border-indigo-200 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100" alt="Hôte" />
              </div>
            </div>

            <div className="space-y-8 mb-12">
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Réservation sécurisée</h4>
                  <p className="text-gray-500 text-sm">Votre paiement est protégé et nous garantissons la conformité du logement.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Arrivée autonome</h4>
                  <p className="text-gray-500 text-sm">Vous pouvez entrer dans les lieux avec une boîte à clé sécurisée.</p>
                </div>
              </div>
            </div>

            <div className="prose prose-indigo max-w-none border-b border-gray-100 pb-12 mb-12">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">À propos de ce logement</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {property.description}
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Ce que propose ce logement</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-12">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-gray-700">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                      {amenity === "Wifi" && <Wifi className="w-5 h-5" />}
                      {amenity === "Piscine" && <Waves className="w-5 h-5" />}
                      {amenity === "AC" && <Wind className="w-5 h-5" />}
                      {amenity === "Parking" && <Car className="w-5 h-5" />}
                      {!["Wifi", "Piscine", "AC", "Parking"].includes(amenity) && <CheckCircle2 className="w-5 h-5" />}
                    </div>
                    <span className="font-medium">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="sticky top-24 bg-white border border-gray-100 shadow-2xl shadow-indigo-100/40 rounded-3xl p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <span className="text-3xl font-extrabold text-gray-900">{property.pricePerWeek}€</span>
                  <span className="text-gray-500 font-medium"> / semaine</span>
                </div>
                <div className="flex items-center gap-1 text-sm font-bold">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span>{property.rating}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="grid grid-cols-2 border border-gray-200 rounded-2xl overflow-hidden">
                  <div className="p-4 border-r border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Arrivée</p>
                    <input 
                      type="date" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="text-sm font-bold text-gray-900 bg-transparent border-none p-0 focus:ring-0 w-full" 
                    />
                  </div>
                  <div className="p-4 hover:bg-gray-50 cursor-pointer transition-colors">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Départ</p>
                    <input 
                      type="date" 
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="text-sm font-bold text-gray-900 bg-transparent border-none p-0 focus:ring-0 w-full" 
                    />
                  </div>
                  <div className="col-span-2 p-4 border-t border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Voyageurs</p>
                    <p className="text-sm font-bold text-gray-900">{property.guests} voyageurs</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleBooking}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 mb-6 flex items-center justify-center gap-2"
              >
                <CalendarIcon className="w-5 h-5" />
                Réserver mon séjour
              </button>

              {actionError && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2 mb-4">
                  {actionError}
                </p>
              )}

              <p className="text-center text-gray-400 text-sm mb-6 italic">Aucun montant ne sera débité pour le moment</p>

              <div className="space-y-4 border-t border-gray-100 pt-6">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>{property.pricePerWeek}€ x 1 semaine</span>
                  <span>{property.pricePerWeek}€</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Frais de service Demeure</span>
                  <span>{Math.round(property.pricePerWeek * 0.1)}€</span>
                </div>
                <div className="flex justify-between text-gray-900 font-bold text-lg pt-4 border-t border-gray-50">
                  <span>Total (TTC)</span>
                  <span>{Math.round(property.pricePerWeek * 1.1)}€</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
