
import { FaFacebookF, FaLinkedinIn, FaYoutube, FaWordpress } from "react-icons/fa";
import logoMutualite from "../assets/logo-mutualite-francaise.png";

export default function Footer() {
  return (
    <footer className="bg-[#353332] text-white pb-6 px-0 w-full">
      {/* Top gradient menu */}
      <div className="w-full bg-gradient-to-r from-[#E21B1B] to-[#FF6600] py-10 px-0">
        <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-8 text-white text-base font-normal px-8 max-w-none">
          <div>
            <div className="font-semibold mb-3">Particulier</div>
            <div>Mutuelle jeune</div>
            <div>Mutuelle famille</div>
            <div>Mutuelle senior</div>
            <div>Mutuelle à la carte</div>
            <div>Mutuelle hospitalisation</div>
          </div>
          <div>
            <div className="font-semibold mb-3">Agent et collectivité</div>
            <div>Mutuelle agent territorial</div>
            <div>Prévoyance agent territorial</div>
          </div>
          <div>
            <div className="font-semibold mb-3">Communes et partenaires</div>
            <div>Mutuelle communale</div>
            <div>Mutuelle locataire</div>
            <div>Mutuelle association</div>
          </div>
          <div>
            <div className="font-semibold mb-3">Indépendant</div>
            <div>Mutuelle TNS</div>
          </div>
          <div>
            <div className="font-semibold mb-3">Entreprise</div>
            <div>Mutuelle TPE – PME</div>
            <div>Mutuelle ESAT</div>
            <div>Mutuelle santé CCN</div>
            <div>Mutuelle sur-mesure</div>
            <div>Prévoyance collective</div>
            <div>Courrier</div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="w-full mt-10 grid grid-cols-1 md:grid-cols-4 gap-8 items-start px-8 max-w-none">
        <div>
          <div className="text-2xl font-semibold mb-4" style={{color:'#fff'}}>Suivez-nous</div>
          <div className="flex gap-3 mb-6">
            <a href="#" className="w-10 h-10 flex items-center justify-center rounded border border-white/40 hover:bg-white/10 transition"><FaFacebookF /></a>
            <a href="#" className="w-10 h-10 flex items-center justify-center rounded border border-white/40 hover:bg-white/10 transition"><FaLinkedinIn /></a>
            <a href="#" className="w-10 h-10 flex items-center justify-center rounded border border-white/40 hover:bg-white/10 transition"><FaYoutube /></a>
            <a href="#" className="w-10 h-10 flex items-center justify-center rounded border border-white/40 hover:bg-white/10 transition"><FaWordpress /></a>
          </div>
          <img src={logoMutualite} alt="Mutualité Française" className="h-10 mt-6" />
        </div>
        <div className="space-y-2">
          <div>Contacter un conseiller</div>
          <div>FAQ</div>
          <div>Index Homme Femme</div>
        </div>
        <div className="space-y-2">
          <div>Mutualité Française</div>
          <div>Réclamations – Médiation</div>
          <div>Espace résiliation</div>
        </div>
        <div className="space-y-2">
          <div>Avis clients</div>
          <div>Espace presse</div>
          <div>Partenariats</div>
          <div>Webinars</div>
          <div className="mt-6 border border-white/40 rounded-xl p-4 w-fit">
            <div className="text-sm mb-1">Avis Google</div>
            <div className="text-lg">★★★★★</div>
            <div className="text-xs">4,8 étoiles | 692 avis Google</div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 mt-10 pt-6 text-center text-sm text-white/80 w-full px-8">
        <div className="flex flex-col md:flex-row justify-center gap-8">
          <div>Politique de protection des données personnelles</div>
          <div>Mentions légales</div>
          <div>Statuts, règlement mutualiste et rapports</div>
          <div>Préférences cookies</div>
        </div>
      </div>
    </footer>
  );
}
