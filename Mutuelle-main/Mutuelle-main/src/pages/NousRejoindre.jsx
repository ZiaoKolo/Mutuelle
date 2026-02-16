import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function NousRejoindre() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const actualites = [
    {
      image: 'https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=800&q=80',
      title: 'Former les managers pour accompagner la transformation de France Mutuelle'
    },
    {
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80',
      title: 'Vœux 2026 : France Mutuelle réunit ses collaborateurs'
    },
    {
      image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80',
      title: 'Ateliers Communication assertive et positive'
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % actualites.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + actualites.length) % actualites.length);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[400px] lg:h-[635px] bg-cover bg-center flex items-stretch" style={{backgroundImage: "url('https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=1350&q=80')"}}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/50"></div>
          <div className="relative z-10 max-w-[1520px] mx-auto px-4 lg:px-10 flex items-center h-full">
            <div className="bg-black/40 rounded-xl p-8 lg:p-12 max-w-2xl">
              <div className="text-white text-sm mb-6">
                <a href="/" className="underline">Accueil</a>
                <span className="mx-2">&gt;</span>
                <span>Nous rejoindre</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4 lg:mb-6">
                Nous rejoindre
              </h1>
              <p className="text-xl lg:text-3xl text-white font-light">
                Intégrez une entreprise qui place l'humain au cœur de ses priorités.
              </p>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="max-w-[1128px] mx-auto px-4 lg:px-10 py-12 lg:py-20 text-center">
          <p className="text-xl lg:text-2xl font-semibold mb-6 leading-relaxed bg-gradient-to-r from-red-600 via-red-500 to-orange-500 bg-clip-text text-transparent">
            En rejoignant France Mutuelle, vous intégrez une mutuelle à taille humaine, animée par un esprit de solidarité et de proximité.
          </p>
          <p className="text-base lg:text-lg text-gray-700 leading-relaxed">
            Vous évoluerez au sein d'un collectif engagé, où chaque collaborateur contribue à créer un environnement de travail inclusif et stimulant, porté par des valeurs fortes et partagées.
          </p>
        </section>

        {/* Politique RH */}
        <section className="bg-[#F6F3EE] py-12 lg:py-20">
          <div className="max-w-[1520px] mx-auto px-4 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl lg:text-5xl font-bold text-gray-700 mb-6">
                  Politique RH
                </h2>
                <p className="text-base text-gray-700 mb-4 leading-relaxed">
                  Chez France Mutuelle, notre politique RH repose sur l'accompagnement, l'évolution et le bien-être de nos collaborateurs. Nous mettons un point d'honneur à offrir un environnement de travail stimulant, qui valorise les talents et permet à chacun de s'épanouir pleinement tout au long de sa carrière.
                </p>
                <p className="text-base text-gray-700 mb-4 leading-relaxed">
                  Nous nous engageons à offrir des perspectives de développement avec des formations régulières. Nous souhaitons bâtir une relation de confiance et durable avec nos équipes.
                </p>
                <p className="text-base text-gray-700 mb-6 leading-relaxed">
                  Nos métiers couvrent des expertises diverses, offrant ainsi de nombreuses opportunités pour évoluer dans un environnement dynamique.
                </p>
                <button className="px-8 py-3 bg-gradient-to-r from-red-600 via-orange-500 to-orange-600 text-white rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all mb-6">
                  Découvrir
                </button>
                <div className="flex flex-wrap gap-3">
                  <button className="px-6 py-3 border-2 border-gray-700 text-gray-700 rounded-full font-semibold hover:bg-gray-700 hover:text-white transition-colors">
                    Nos métiers
                  </button>
                  <button className="px-6 py-3 border-2 border-gray-700 text-gray-700 rounded-full font-semibold hover:bg-gray-700 hover:text-white transition-colors">
                    Recrutement
                  </button>
                  <button className="px-6 py-3 border-2 border-gray-700 text-gray-700 rounded-full font-semibold hover:bg-gray-700 hover:text-white transition-colors">
                    Formation
                  </button>
                </div>
              </div>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80" 
                  alt="Femme en entretien" 
                  className="rounded-lg shadow-xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Valeurs et Engagements */}
        <section className="relative min-h-[600px] bg-cover bg-center flex items-center" style={{backgroundImage: "url('/images/valeur-engagement.jpg')"}}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/60"></div>
          <div className="relative z-10 max-w-[1520px] mx-auto px-4 lg:px-10 py-12 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
                Nos valeurs et engagements
              </h2>
              <p className="text-base text-white mb-4 leading-relaxed">
                Nos valeurs reflètent notre vision d'un environnement de travail inclusif, respectueux et engagé. Chez France Mutuelle, nous croyons en la force de la diversité et au pouvoir de l'inclusion. Nos actions s'articulent autour de la promotion de l'égalité des chances, du respect des différences et du bien-être de chacun.
              </p>
              <p className="text-base text-white mb-6 leading-relaxed">
                Nous mettons en place des initiatives concrètes pour valoriser la diversité au sein de nos équipes et assurer un équilibre entre vie professionnelle et personnelle.
              </p>
              <button className="px-8 py-3 bg-white text-blue-900 rounded-full font-semibold hover:bg-gray-100 transition-colors mb-6">
                En savoir plus
              </button>
              <div className="flex flex-wrap gap-3">
                <button className="px-6 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-colors">
                  Diversité et inclusion
                </button>
                <button className="px-6 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-900 transition-colors">
                  Index égalité
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Notre Identité */}
        <section className="bg-white py-12 lg:py-20">
          <div className="max-w-[1520px] mx-auto px-4 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="order-2 lg:order-1">
                <img 
                  src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=800&q=80" 
                  alt="Notre identité" 
                  className="rounded-lg shadow-xl w-full"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl lg:text-5xl font-bold text-gray-700 mb-6">
                  Notre identité
                </h2>
                <p className="text-base text-gray-700 mb-4 leading-relaxed">
                  France Mutuelle est une mutuelle fondée sur des valeurs solides de solidarité et de proximité.
                </p>
                <p className="text-base text-gray-700 mb-6 leading-relaxed">
                  Nos actions et nos engagements s'articulent autour de la satisfaction de nos adhérents et le bien-être de nos collaborateurs.
                </p>
                <button className="px-8 py-3 bg-gradient-to-r from-red-600 via-orange-500 to-orange-600 text-white rounded-full font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all">
                  Qui sommes-nous?
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Vous Souhaitez Nous Rejoindre */}
        <section className="relative bg-gradient-to-r from-orange-500 to-red-600 py-12 lg:py-20 overflow-hidden">
          <div className="relative z-10 max-w-[1520px] mx-auto px-4 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80" 
                  alt="Vous souhaitez nous rejoindre ?" 
                  className="rounded-lg w-full"
                />
              </div>
              <div className="text-white">
                <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                  Vous souhaitez nous rejoindre ?
                </h2>
                <p className="text-base mb-4 leading-relaxed">
                  Convaincus que la diversité des parcours est enrichissante pour l'humain et pour la mutuelle, nous accueillons tous types de profils et de cursus : stage, alternance, personnes issues d'univers professionnels variés ou en reconversion, vous êtes les bienvenus.
                </p>
                <p className="text-base mb-6 leading-relaxed">
                  Vous êtes animé par l'esprit d'équipe et l'envie d'excellence ? Rejoignez nos équipes !
                </p>
                <div className="flex flex-wrap gap-3">
                  <button className="px-8 py-3 bg-white text-orange-500 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                    Nos offres
                  </button>
                  <button className="px-8 py-3 bg-white text-orange-500 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                    Candidature spontanée
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Actualités RH */}
        <section className="max-w-[1520px] mx-auto px-4 lg:px-10 py-12 lg:py-20">
          <div className="flex justify-between items-center mb-8 lg:mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-700">
              Actualités RH
            </h2>
            <a 
              href="/actualites-rh" 
              className="flex items-center gap-2 text-orange-500 font-semibold hover:gap-3 transition-all"
            >
              Voir plus
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>

          <div className="relative">
            {/* Desktop Slider */}
            <div className="hidden lg:block overflow-hidden">
              <div 
                className="flex gap-6 transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 33.333}%)` }}
              >
                {actualites.map((actu, index) => (
                  <div key={index} className="flex-shrink-0 w-1/3">
                    <img 
                      src={actu.image} 
                      alt={actu.title} 
                      className="w-full aspect-video object-cover rounded-lg mb-4"
                    />
                    <h3 className="text-lg font-semibold text-gray-700 leading-snug">
                      {actu.title}
                    </h3>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Slider */}
            <div className="lg:hidden space-y-6">
              {actualites.map((actu, index) => (
                <div key={index}>
                  <img 
                    src={actu.image} 
                    alt={actu.title} 
                    className="w-full aspect-video object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-lg font-semibold text-gray-700 leading-snug">
                    {actu.title}
                  </h3>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="hidden lg:flex absolute left-0 top-1/3 -translate-y-1/2 -translate-x-6 w-12 h-12 bg-white border-2 border-gray-300 rounded-full items-center justify-center hover:bg-gray-50 hover:border-gray-700 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>

            <button
              onClick={nextSlide}
              className="hidden lg:flex absolute right-0 top-1/3 -translate-y-1/2 translate-x-6 w-12 h-12 bg-white border-2 border-gray-300 rounded-full items-center justify-center hover:bg-gray-50 hover:border-gray-700 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </section>
      </main>
      {/* Le Footer est déjà inclus dans App.jsx, ne pas le dupliquer ici */}
    </div>
  );
}