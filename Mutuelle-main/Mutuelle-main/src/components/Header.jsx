
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RxAccessibility } from 'react-icons/rx';
import { FaBriefcase, FaUser } from 'react-icons/fa';
import { TbBuildingArch } from 'react-icons/tb';
import { HiMenu, HiX } from 'react-icons/hi';
import logo from '../assets/logo.svg';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Détection du scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    "Accueil",
    "À propos",
    "Notre équipe",
    "Nos Projets",
    "Actualités",
    "Galerie",
    "Contact",
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white border-b border-[#F6F3EE] ${scrolled ? "shadow-lg h-[74px]" : "h-[128px]"
        }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 lg:px-8 h-full">
        <div className="h-full flex items-center justify-between">
          {/* Logo */}
          <div className="shrink-0">
            <a href="/">
              <img
                src={logo}
                alt="France Mutuelle"
                className={`transition-all duration-500 ${scrolled ? "w-[136px]" : "w-[204px]"
                  }`}
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex flex-col items-end justify-center gap-2 flex-1 ml-8 h-full py-2">
            {/* Top Links */}
            <div
              className={`flex items-center gap-5 transition-all duration-500 ${scrolled ? "opacity-0 h-0 overflow-hidden" : "opacity-100 h-auto"
                }`}
            >
              <div className="bg-[#F6F3EE] rounded-[10px] h-[40px] flex items-center gap-2.5 px-3">
                <Link
                  to="/accessibilite"
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-[10px] hover:bg-[#E4DFD8] transition-colors"
                >
                  <RxAccessibility className="w-5 h-5 text-[#635E58]" />
                  <span className="text-sm font-medium text-[#635E58]">
                    Accessibilité
                  </span>
                </Link>

                <Link
                  to="/nous-rejoindre"
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-[10px] hover:bg-[#E4DFD8] transition-colors"
                >
                  <FaBriefcase className="w-5 h-5 text-[#635E58]" />
                  <span className="text-sm font-medium text-[#635E58]">
                    Nous rejoindre
                  </span>
                </Link>

                <Link
                  to="/agence"
                  className="flex items-center gap-1.5 px-3 py-2.5 rounded-[10px] hover:bg-[#E4DFD8] transition-colors"
                >
                  <TbBuildingArch className="w-5 h-5 text-[#635E58]" />
                  <span className="text-sm font-medium text-[#635E58]">
                    Agence
                  </span>
                </Link>
              </div>

              {/* Account Button */}
              <button
                onClick={() =>
                  setIsAccountMenuOpen(!isAccountMenuOpen)
                }
                className="relative px-8 py-2.5 border border-[#635E58] rounded-[10px] text-[#635E58] font-medium hover:border-[#E52638] hover:text-[#E52638] transition-all group"
              >
                <span className="flex items-center gap-2">
                  <FaUser className="w-5 h-5" />
                  Espace personnel
                </span>

                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 px-8 py-2.5 bg-gradient-to-r from-[#E52638] via-[#F21F22] to-[#FF6500] bg-clip-text text-transparent">
                  <FaUser className="w-5 h-5" />
                  Espace personnel
                </span>
              </button>
            </div>

            {/* Main Menu */}
            <nav className={`flex items-center gap-7 transition-all duration-500 ${scrolled ? "pt-0" : "pt-2"}`}>
              {menuItems.map((item) => (
                <a
                  key={item}
                  href={`#${item
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className="relative text-base font-medium text-[#635E58] bg-clip-text hover:bg-gradient-to-r hover:from-[#E52638] hover:via-[#F21F22] hover:to-[#FF6500] hover:text-transparent transition-all group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] rounded-full bg-gradient-to-r from-[#E52638] via-[#F21F22] to-[#FF6500] opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </a>
              ))}
            </nav>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-[#635E58] hover:text-[#E52638]"
          >
            {isMenuOpen ? (
              <HiX className="w-7 h-7" />
            ) : (
              <HiMenu className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[74px] bg-white z-40 overflow-y-auto">
          <nav className="px-6 py-8 flex flex-col gap-6">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
                className="text-base font-medium text-[#635E58] hover:text-[#E52638] pb-3 border-b border-[#F6F3EE]"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}

            <div className="mt-8 pt-8 border-t border-[#F6F3EE] bg-[#F6F3EE] rounded-[10px] p-6 flex flex-col gap-6">
              <Link to="/accessibilite" className="flex items-center gap-3">
                <RxAccessibility className="w-6 h-6" />
                <span className="text-sm font-medium">
                  Accessibilité
                </span>
              </Link>

              <Link to="/nous-rejoindre" className="flex items-center gap-3">
                <FaBriefcase className="w-6 h-6" />
                <span className="text-sm font-medium">
                  Nous rejoindre
                </span>
              </Link>

              <Link to="/agence" className="flex items-center gap-3">
                <TbBuildingArch className="w-6 h-6" />
                <span className="text-sm font-medium">
                  Agence
                </span>
              </Link>
            </div>
          </nav>
        </div>
      )}
      {/* Account Side Menu */}
      {/* Backdrop */}
      {isAccountMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[60]"
          onClick={() => setIsAccountMenuOpen(false)}
        />
      )}

      {/* Side Menu Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-[100%] sm:w-[400px] bg-white z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out ${isAccountMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="p-8 h-full flex flex-col">
          {/* Close Button */}
          <div className="flex justify-end mb-12">
            <button
              onClick={() => setIsAccountMenuOpen(false)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <HiX className="w-8 h-8 text-[#635E58]" />
            </button>
          </div>

          {/* Title */}
          <h2 className="text-3xl font-light text-[#635E58] mb-12 leading-tight">
            Connectez-vous
            <br />
            à votre espace
          </h2>

          {/* Options */}
          <div className="flex flex-col gap-6">
            <Link
              to="/connexion-adherent"
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-[#FF4717] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <FaUser className="w-5 h-5" />
                </div>
                <span className="text-lg font-medium text-[#635E58] group-hover:text-[#FF4717] transition-colors">
                  Adhérent
                </span>
              </div>
              <svg className="w-6 h-6 text-[#635E58] group-hover:text-[#FF4717] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <Link
              to="/connexion-entreprise"
              className="flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-[#FF4717] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <FaBriefcase className="w-5 h-5" />
                </div>
                <span className="text-lg font-medium text-[#635E58] group-hover:text-[#FF4717] transition-colors">
                  Entreprise
                </span>
              </div>
              <svg className="w-6 h-6 text-[#635E58] group-hover:text-[#FF4717] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
