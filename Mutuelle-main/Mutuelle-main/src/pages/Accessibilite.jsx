import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Accessibilite() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-6 text-[#635E58]">Accessibilité</h1>
        <p className="mb-4 text-lg text-gray-700">
          France Mutuelle s'engage à rendre son site accessible au plus grand nombre, y compris aux personnes en situation de handicap.
        </p>
        <ul className="list-disc pl-6 mb-6 text-gray-700">
          <li>Navigation clavier optimisée</li>
          <li>Contrastes de couleurs respectés</li>
          <li>Textes alternatifs pour les images</li>
          <li>Compatibilité avec les lecteurs d'écran</li>
          <li>Structure claire des pages</li>
        </ul>
        <p className="mb-4 text-gray-700">
          Si vous rencontrez un problème d'accessibilité, contactez-nous à <a href="mailto:accessibilite@francemutuelle.fr" className="text-[#E52638] underline">accessibilite@francemutuelle.fr</a> pour que nous puissions améliorer votre expérience.
        </p>
        <p className="text-gray-700">
          Cette page sera enrichie régulièrement pour vous tenir informé de nos actions et évolutions en matière d’accessibilité numérique.
        </p>
      </main>
      <Footer />
    </div>
  );
}
