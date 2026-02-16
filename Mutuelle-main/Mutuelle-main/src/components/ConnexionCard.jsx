import React, { useState } from 'react';
import { Eye, EyeOff, User, Key, HelpCircle } from 'lucide-react';
import logo from '../assets/logo.svg';
import { useNavigate } from 'react-router-dom';

export default function ConnexionCard() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login:', { email, password, rememberMe });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-linear-to-br from-orange-400 via-red-500 to-red-600">
      {/* Logo */}
      <div className="flex flex-col items-center mb-6">
        <img src={logo} alt="France Mutuelle" className="w-35 h-auto mb-2" />
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email Field */}
          <div className="relative">
            <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="pl-4 pr-2 py-4">
                <User className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1 pr-4">
                <label htmlFor="email" className="block text-xs text-gray-600 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full outline-none text-gray-800 text-sm"
                />
              </div>
            </div>
          </div>
          {/* Password Field */}
          <div className="relative">
            <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="pl-4 pr-2 py-4">
                <Key className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <label htmlFor="password" className="block text-xs text-gray-600 mb-1">
                  Mot de passe
                </label>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full outline-none text-gray-800 text-sm pr-2"
                />
              </div>
              <div className="flex items-center gap-1 pr-2">
                <button
                  type="button"
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Aide"
                >
                  <HelpCircle className="w-5 h-5 text-gray-400" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5 text-gray-400" />
                  ) : (
                    <Eye className="w-5 h-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>
          </div>
          {/* Remember Me */}
          <div className="flex items-center justify-center gap-2 py-2">
            <label htmlFor="rememberMe" className="text-sm text-gray-600 cursor-pointer flex items-center gap-2">
              <span>Mémoriser mon identifiant</span>
              <div className="relative">
                <input
                  id="rememberMe"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer-checked:bg-red-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
              </div>
            </label>
          </div>
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all"
          >
            CONNEXION
          </button>
          {/* Forgot Password */}
          <button
            type="button"
            className="w-full bg-gray-300 hover:bg-gray-400 text-gray-700 font-medium py-2.5 rounded-xl text-sm transition-colors"
          >
            J'ai oublié mon mot de passe
          </button>
          {/* First Connection */}
          <div className="pt-4 border-t border-gray-200 mt-6">
            <p className="text-center text-gray-500 text-xs mb-3">
              <small>
                1<sup>ère</sup> connexion ?
              </small>
            </p>
            <button
              type="button"
              className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all"
              onClick={() => navigate('/inscription')}
            >
              CRÉER MON ESPACE
            </button>
            <button
              type="button"
              className="w-full text-center text-sm text-gray-600 hover:text-gray-800 mt-3 py-2"
            >
              Besoin d'aide ? Cliquez ici.
            </button>
          </div>
        </form>
      </div>
      {/* Footer Links */}
      <div className="text-center mt-6 space-y-1">
        <a href="#" className="block text-sm text-white hover:text-gray-200 transition-colors">
          Nos Conditions Générales d'Utilisation
        </a>
        <a href="#" className="block text-sm text-white hover:text-gray-200 transition-colors">
          Protection des données personnelles
        </a>
        <a href="#" className="block text-sm text-white hover:text-gray-200 transition-colors">
          Mentions légales
        </a>
      </div>
    </div>
  );
}

