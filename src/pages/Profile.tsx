
import { useEffect } from 'react';
import { User, Settings, Heart, Calendar, LogOut, ChevronRight, MapPin, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const Profile = () => {
  const { user, logout, bookings, favorites, properties, toggleFavorite } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const favoriteProperties = properties.filter(p => favorites.includes(p.id));

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center">
              <div className="w-24 h-24 rounded-full bg-indigo-100 border-4 border-white shadow-lg mx-auto mb-6 flex items-center justify-center overflow-hidden">
                <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{user.name}</h3>
              <p className="text-gray-500 text-sm font-medium mb-6">Membre depuis Janvier 2024</p>
              <button className="w-full py-3 bg-gray-50 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all border border-gray-100 flex items-center justify-center gap-2">
                <Settings className="w-4 h-4" />
                Modifier le profil
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-4 space-y-1">
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-50 text-indigo-600 rounded-xl font-bold text-sm">
                  <User className="w-4 h-4" />
                  Tableau de bord
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl font-bold text-sm transition-all">
                  <Calendar className="w-4 h-4" />
                  Mes réservations
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-gray-50 rounded-xl font-bold text-sm transition-all">
                  <Heart className="w-4 h-4" />
                  Mes favoris
                </button>
                <button 
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl font-bold text-sm transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  Se déconnecter
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* Active Bookings */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Mes Réservations ({bookings.length})</h2>
                <Link to="/explore" className="text-indigo-600 font-bold text-sm">Explorer plus</Link>
              </div>
              
              {bookings.length > 0 ? (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 hover:shadow-xl transition-all duration-300">
                      <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden shrink-0">
                        <img src={booking.property.image} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="text-xl font-bold text-gray-900">{booking.property.title}</h4>
                            <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest">{booking.status}</span>
                          </div>
                          <p className="text-gray-500 text-sm flex items-center gap-1 mb-2">
                            <MapPin className="w-3.5 h-3.5" /> {booking.property.location}
                          </p>
                          <p className="text-indigo-600 text-sm font-bold flex items-center gap-2">
                            <Calendar className="w-4 h-4" /> du {booking.startDate} au {booking.endDate}
                          </p>
                        </div>
                        <div className="flex items-center justify-between mt-4">
                          <span className="text-lg font-bold text-gray-900">{booking.totalPrice}€</span>
                          <Link to={`/property/${booking.propertyId}`} className="text-indigo-600 font-bold text-sm flex items-center gap-1">Détails <ChevronRight className="w-4 h-4" /></Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-200 text-center">
                  <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 font-medium">Vous n'avez pas encore de réservations.</p>
                  <Link to="/explore" className="mt-4 inline-block px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold">Réserver maintenant</Link>
                </div>
              )}
            </section>

            {/* Favorites */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Mes Favoris ({favoriteProperties.length})</h2>
              </div>
              
              {favoriteProperties.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {favoriteProperties.map((property) => (
                    <div key={property.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group">
                      <div className="relative aspect-video">
                        <img src={property.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="" />
                        <button 
                          onClick={() => toggleFavorite(property.id)}
                          className="absolute top-4 right-4 p-2 bg-white rounded-full text-red-500 shadow-md"
                        >
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      </div>
                      <div className="p-5">
                        <Link to={`/property/${property.id}`}>
                          <h4 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{property.title}</h4>
                        </Link>
                        <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                          <span>{property.rating}</span>
                          <span className="mx-2">•</span>
                          <span>{property.pricePerWeek}€ / sem</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-200 text-center">
                  <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 font-medium">Aucun favori pour le moment.</p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
