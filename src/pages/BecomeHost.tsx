
import React, { useState } from 'react';
import { Zap, DollarSign, Heart, ShieldCheck, Image as ImageIcon, Plus, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PropertyType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ApiError } from '../utils/api';

const BecomeHost = () => {
  const { addProperty, user } = useStore();
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    type: 'Appartement' as PropertyType,
    location: '',
    pricePerWeek: 500,
    guests: 2,
    beds: 1,
    baths: 1,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
    description: '',
    amenities: ['Wifi', 'Cuisine']
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setError(null);
      await addProperty({
        ...formData,
        rating: 5.0,
        reviews: 0,
      });

      setIsSuccess(true);
      setTimeout(() => {
        navigate('/explore');
      }, 2000);
    } catch (err) {
      if (err instanceof ApiError) {
        const firstError = Object.values(err.payload.errors || {})[0]?.[0];
        setError(firstError || err.payload.message || "Impossible de publier l'annonce.");
      } else {
        setError("Impossible de publier l'annonce.");
      }
    }
  };

  return (
    <div className="bg-white">
      <AnimatePresence>
        {isSuccess && (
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
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Annonce publiée !</h2>
              <p className="text-gray-500 mb-6">Votre propriété est maintenant visible par des milliers de voyageurs.</p>
              <p className="text-indigo-600 font-bold text-sm">Redirection vers le catalogue...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="relative py-24 bg-indigo-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 leading-tight">
              Ouvrez votre porte au <span className="text-indigo-400">monde entier</span>.
            </h1>
            <p className="text-xl text-indigo-100 mb-10 leading-relaxed">
              Gagnez des revenus supplémentaires en partageant votre logement. Que ce soit une chambre d'amis, un appartement ou une villa, devenez hôte sur Demeure dès aujourd'hui.
            </p>
            {!showForm && (
              <button 
                onClick={() => setShowForm(true)}
                className="px-10 py-5 bg-white text-indigo-900 rounded-2xl font-bold text-xl hover:bg-indigo-50 transition-all shadow-xl"
              >
                Commencer mon annonce
              </button>
            )}
          </div>
        </div>
      </section>

      {showForm ? (
        <section className="py-24 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[3rem] shadow-2xl p-12 border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Décrivez votre propriété</h2>
              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3 mb-6">
                  {error}
                </p>
              )}
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Titre de l'annonce</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: Villa moderne avec vue mer"
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold focus:ring-2 focus:ring-indigo-500"
                      value={formData.title}
                      onChange={e => setFormData({...formData, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Type de bien</label>
                    <select 
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold focus:ring-2 focus:ring-indigo-500 appearance-none"
                      value={formData.type}
                      onChange={e => setFormData({...formData, type: e.target.value as PropertyType})}
                    >
                      <option value="Appartement">Appartement</option>
                      <option value="Villa">Villa</option>
                      <option value="Maison">Maison</option>
                      <option value="Chalet">Chalet</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Localisation</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ville, Pays"
                    className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold focus:ring-2 focus:ring-indigo-500"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Prix/sem</label>
                    <input 
                      type="number" 
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold"
                      value={formData.pricePerWeek}
                      onChange={e => setFormData({...formData, pricePerWeek: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Voyageurs</label>
                    <input 
                      type="number" 
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold"
                      value={formData.guests}
                      onChange={e => setFormData({...formData, guests: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Chambres</label>
                    <input 
                      type="number" 
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold"
                      value={formData.beds}
                      onChange={e => setFormData({...formData, beds: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Bains</label>
                    <input 
                      type="number" 
                      className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold"
                      value={formData.baths}
                      onChange={e => setFormData({...formData, baths: Number(e.target.value)})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Description</label>
                  <textarea 
                    rows={4}
                    required
                    className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold focus:ring-2 focus:ring-indigo-500"
                    placeholder="Parlez-nous de votre logement..."
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  ></textarea>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">URL de l'image</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="url" 
                      className="w-full pl-12 pr-6 py-4 bg-gray-50 rounded-2xl border-none font-bold"
                      placeholder="https://..."
                      value={formData.image}
                      onChange={e => setFormData({...formData, image: e.target.value})}
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-xl hover:bg-indigo-700 transition-all shadow-xl flex items-center justify-center gap-2"
                >
                  <Plus className="w-6 h-6" />
                  Publier mon annonce
                </button>
              </form>
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Why Host? */}
          <section className="py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi devenir hôte ?</h2>
                <p className="text-gray-500 max-w-2xl mx-auto text-lg">Rejoignez une communauté de propriétaires passionnés et commencez à rentabiliser votre bien.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                  {
                    icon: <DollarSign className="w-10 h-10" />,
                    title: "Revenus garantis",
                    desc: "Fixez vos propres prix et recevez vos paiements automatiquement après chaque séjour."
                  },
                  {
                    icon: <ShieldCheck className="w-10 h-10" />,
                    title: "Protection totale",
                    desc: "Bénéficiez de notre assurance hôte incluse couvrant jusqu'à 1 000 000 € de dommages."
                  },
                  {
                    icon: <Zap className="w-10 h-10" />,
                    title: "Outils simples",
                    desc: "Gérez vos réservations, vos calendriers et vos messages via notre plateforme intuitive."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-10 bg-gray-50 rounded-[2.5rem] border border-gray-100 hover:bg-white hover:shadow-2xl transition-all duration-300">
                    <div className="w-20 h-20 rounded-3xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-8">
                      {item.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How it works */}
          <section className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row items-center gap-20">
                <div className="flex-1 space-y-12">
                  <h2 className="text-4xl font-bold text-gray-900">En 3 étapes simples</h2>
                  <div className="space-y-10">
                    {[
                      { step: '01', title: 'Créez votre annonce', desc: 'Décrivez votre logement, téléchargez des photos et fixez vos dates.' },
                      { step: '02', title: 'Accueillez vos voyageurs', desc: 'Communiquez avec eux et préparez leur arrivée.' },
                      { step: '03', title: 'Recevez votre paiement', desc: 'Le virement est effectué 24h après l\'arrivée du voyageur.' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-6">
                        <span className="text-5xl font-black text-indigo-200">{item.step}</span>
                        <div>
                          <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                          <p className="text-gray-500">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="bg-white p-12 rounded-[3rem] shadow-2xl shadow-indigo-100 border border-gray-100">
                    <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Estimation de vos revenus</h3>
                    <div className="space-y-8">
                      <div>
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-widest block mb-4">Votre ville</label>
                        <input type="text" placeholder="Paris, France" className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold" />
                      </div>
                      <div>
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-widest block mb-4">Type de logement</label>
                        <select className="w-full px-6 py-4 bg-gray-50 rounded-2xl border-none font-bold appearance-none">
                          <option>Logement entier</option>
                          <option>Chambre privée</option>
                        </select>
                      </div>
                      <div className="pt-8 border-t border-gray-100 text-center">
                        <p className="text-gray-500 mb-2">Gagnez jusqu'à</p>
                        <p className="text-6xl font-black text-indigo-600 mb-8">2,450€<span className="text-xl font-bold text-gray-400">/mois</span></p>
                        <button 
                          onClick={() => setShowForm(true)}
                          className="w-full py-5 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all"
                        >
                          Démarrer mon annonce
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-24">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <div className="w-20 h-20 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-10">
                <Heart className="w-10 h-10 fill-current" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Nous sommes là pour vous aider</h2>
              <p className="text-xl text-gray-500 mb-10 leading-relaxed">
                De la création de votre annonce à la gestion de vos premiers voyageurs, notre équipe support dédiée aux hôtes est disponible 7j/7.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all w-full sm:w-auto">
                  Contacter le support hôte
                </button>
                <button className="px-8 py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-all w-full sm:w-auto">
                  En savoir plus
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default BecomeHost;
