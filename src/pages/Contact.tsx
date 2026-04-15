
import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';
import { apiRequest, ApiError } from '../utils/api';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Question sur une réservation',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsSubmitting(true);
    setError(null);

    try {
      await apiRequest('/contact', {
        method: 'POST',
        body: JSON.stringify(formData),
      });

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Question sur une réservation',
        message: '',
      });

      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      if (err instanceof ApiError) {
        const firstError = Object.values(err.payload.errors || {})[0]?.[0];
        setError(firstError || err.payload.message || 'Impossible d\'envoyer votre message.');
      } else {
        setError('Impossible d\'envoyer votre message.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold text-gray-900 mb-6"
          >
            Parlons de votre <span className="text-indigo-600">prochain voyage</span>.
          </motion.h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Notre équipe d'experts est là pour répondre à toutes vos questions et vous aider à trouver le séjour parfait.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                <p className="text-gray-500 text-sm">Notre équipe répond sous 24h.</p>
                <a href="mailto:contact@demeure.com" className="text-indigo-600 font-bold mt-2 block hover:underline transition-all">contact@demeure.com</a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Téléphone</h4>
                <p className="text-gray-500 text-sm">Lun-Ven de 9h à 18h.</p>
                <a href="tel:+33123456789" className="text-indigo-600 font-bold mt-2 block hover:underline transition-all">+33 1 23 45 67 89</a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Bureaux</h4>
                <p className="text-gray-500 text-sm">Venez nous voir à Paris.</p>
                <p className="text-gray-900 font-bold mt-2 block">123 Avenue de Paris, 75001 Paris</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-indigo-100/30 border border-gray-100">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                  <MessageSquare className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Envoyez-nous un message</h3>
                  <p className="text-gray-500 font-medium">Nous vous répondrons dans les plus brefs délais.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Nom complet</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Jean Dupont"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-600 transition-all outline-none font-medium" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Email</label>
                    <input 
                      required
                      type="email" 
                      placeholder="jean@exemple.com"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-600 transition-all outline-none font-medium" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Sujet</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-600 transition-all outline-none font-medium appearance-none"
                  >
                    <option>Question sur une réservation</option>
                    <option>Devenir hôte</option>
                    <option>Partenariat</option>
                    <option>Autre</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Message</label>
                  <textarea 
                    required
                    rows={6}
                    placeholder="Comment pouvons-nous vous aider ?"
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-indigo-600 transition-all outline-none font-medium resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  disabled={submitted || isSubmitting}
                  className={cn(
                    "w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg",
                    submitted 
                      ? "bg-green-500 text-white shadow-green-100" 
                      : "bg-indigo-600 text-white shadow-indigo-100 hover:bg-indigo-700"
                  )}
                >
                  {submitted ? (
                    <>
                      <CheckCircle2 className="w-6 h-6" />
                      Message envoyé !
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
