import { Mail, Key, Eye, EyeOff } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ConnexionEntrepriseCard() {
  const [formData, setFormData] = useState({
    mail: '',
    password: '',
    rememberLogin: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Connexion Entreprise:', formData);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-linear-to-br from-orange-400 via-red-500 to-red-600">
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md bg-gray-50 rounded-2xl shadow-2xl border border-gray-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email/Identifiant Field */}
            <div>
              <label 
                htmlFor="mail" 
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Identifiant
              </label>
              <div className="relative flex items-center bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-shadow focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200">
                <div className="pl-3 pr-2 py-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  id="mail"
                  name="mail"
                  type="text"
                  value={formData.mail}
                  onChange={handleChange}
                  className="flex-1 outline-none text-gray-800 text-sm bg-transparent pr-3"
                />
              </div>
            </div>
            {/* Password Field */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Mot de passe
              </label>
              <div className="relative flex items-center bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-shadow focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200">
                <div className="pl-3 pr-2 py-3">
                  <Key className="w-5 h-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  className="flex-1 outline-none text-gray-800 text-sm bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-3 py-3 hover:bg-gray-50 transition-colors"
                  aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-400" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              </div>
              <div className="mt-2 text-right">
                <a 
                  href="/inscription.php?mdp_oublie" 
                  className="text-xs text-gray-600 hover:text-red-600 transition-colors"
                >
                  J'ai oublié mon mot de passe
                </a>
              </div>
            </div>
            {/* Remember Login Toggle */}
            <div className="flex items-center justify-end gap-3 py-2">
              <label 
                htmlFor="rememberLogin" 
                className="text-sm text-gray-700 cursor-pointer"
              >
                Mémoriser mon identifiant
              </label>
              <div className="relative">
                <input
                  id="rememberLogin"
                  name="rememberLogin"
                  type="checkbox"
                  checked={formData.rememberLogin}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-red-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full cursor-pointer"></div>
              </div>
            </div>
            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all uppercase text-sm"
              >
                Me connecter
              </button>
            </div>
            {/* Help Link */}
            <div className="text-right">
              <a 
                href="/files_downloaded/document_fixe/activation%20espace%20entreprise.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-gray-700 hover:text-red-600 transition-colors"
              >
                Besoin d'aide pour vous connecter ?
              </a>
            </div>
            {/* Create Account Section */}
            <div className="pt-4 border-t border-gray-300 space-y-4">
              <div className="text-center text-sm text-gray-700">
                1ère connexion ?
              </div>
              <button
                type="button"
                onClick={() => navigate('/inscription-entreprise')}
                className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all uppercase text-sm"
              >
                Créer un compte
              </button>
            </div>
          </form>
        </div>
      </main>
      {/* Footer */}
      <footer className="px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col space-y-2">
            <a 
              href="/public_legal.php?mode=cgu" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white hover:text-gray-200 transition-colors"
            >
              Nos Conditions Générales d'Utilisation
            </a>
            <a 
              href="https://www.francemutuelle.fr/donnees-personnelles-2/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white hover:text-gray-200 transition-colors"
            >
              Protection des données personnelles
            </a>
            <a 
              href="/public_legal.php?mode=mention" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white hover:text-gray-200 transition-colors"
            >
              Mentions légales
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
