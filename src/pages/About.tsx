
import { Target, Globe, ShieldCheck, Heart, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-indigo-50/50 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6"
          >
            Redéfinir le <span className="text-indigo-600">voyage authentique</span>.
          </motion.h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Demeure est née d'une idée simple : permettre à chacun de se sentir chez soi, partout dans le monde, en proposant des séjours de qualité supérieure gérés par des hôtes passionnés.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Destinations', value: '150+' },
              { label: 'Propriétés', value: '12,000+' },
              { label: 'Voyageurs satisfaits', value: '500k+' },
              { label: 'Note moyenne', value: '4.8/5' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center p-8 bg-gray-50 rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-all">
                <p className="text-4xl font-extrabold text-indigo-600 mb-2">{stat.value}</p>
                <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Valeurs</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Ce qui nous guide au quotidien pour vous offrir la meilleure expérience possible.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                icon: <ShieldCheck className="w-8 h-8" />, 
                title: 'Confiance & Sécurité', 
                desc: 'Chaque propriété est vérifiée par nos soins pour garantir votre sécurité et votre confort.' 
              },
              { 
                icon: <Heart className="w-8 h-8" />, 
                title: 'Hospitalité', 
                desc: 'Nous croyons au pouvoir de l\'accueil chaleureux et des petites attentions qui font la différence.' 
              },
              { 
                icon: <Globe className="w-8 h-8" />, 
                title: 'Durabilité', 
                desc: 'Nous encourageons un tourisme responsable et respectueux des communautés locales.' 
              },
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
                <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-8">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                className="rounded-[3rem] shadow-2xl" 
                alt="L'équipe Demeure"
              />
            </div>
            <div className="flex-1 space-y-8">
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">Une équipe passionnée à votre service</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Fondée à Paris par une équipe de voyageurs aguerris, Demeure rassemble aujourd'hui plus de 100 collaborateurs à travers l'Europe. Notre mission est de simplifier la location saisonnière tout en y ajoutant une touche de luxe et d'humanité.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-gray-700">Prix Innovation 2023</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <Target className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-gray-700">Qualité Certifiée</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
