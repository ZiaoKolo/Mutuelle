import { FaUserTie, FaUniversity, FaBriefcase } from "react-icons/fa";

const offres = [
  {
    icon: <FaUserTie size={28} className="text-white" />,
    label: 'Entreprises',
    color: 'text-[#E21B1B]',
    bg: 'bg-gradient-to-br from-[#E21B1B] to-[#FF0066]',
    link: '#',
  },
  {
    icon: <FaUniversity size={28} className="text-white" />,
    label: 'Agents et collectivités',
    color: 'text-[#00B386]',
    bg: 'bg-gradient-to-br from-[#00B386] to-[#0099FF]',
    link: '#',
  },
  {
    icon: <FaBriefcase size={28} className="text-white" />,
    label: 'Indépendants',
    color: 'text-[#7B2FF2]',
    bg: 'bg-gradient-to-br from-[#7B2FF2] to-[#F357A8]',
    link: '#',
  },
];

export default function PrevoyanceCollectivites() {
  return (
    <section className="w-full bg-[#F5F0EB] py-16 px-4" style={{ fontFamily: 'Arial, sans-serif' }}>
      <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Bloc Prévoyance */}
        <div className="bg-white rounded-3xl p-10 shadow-sm">
          <h2 className="text-[2.5rem] font-light mb-3 leading-tight" style={{ color: '#635E58' }}>
            Prévoyance :<br />découvrez nos offres dédiées
          </h2>
          <p className="text-base mb-8 leading-relaxed" style={{ color: '#635E58' }}>
            Découvrez nos solutions de prévoyance pour protéger financièrement vos revenus et votre famille contre les aléas de la vie, en cas d'accident de la vie, d'incapacité ou d'invalidité, de perte d'autonomie ou de décès.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {offres.map((offre, i) => (
              <a
                key={i}
                href={offre.link}
                className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-lg transition-all group"
              >
                <div className={`mb-3 w-16 h-16 flex items-center justify-center rounded-full ${offre.bg} group-hover:scale-110 transition-transform`}>
                  {offre.icon}
                </div>
                <div className="text-gray-500 text-sm mb-1">Pour les</div>
                <div className={`text-xl font-semibold ${offre.color} mb-2`} style={{ color: '#635E58' }}>
                  {offre.label}
                </div>
                <span className={`text-xl ${offre.color} group-hover:translate-x-1 transition-transform`}>
                  →
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Bloc Collectivités */}
        <div className="bg-white rounded-3xl p-10 shadow-sm">
          <h2 className="text-[2.5rem] font-light mb-3 leading-tight" style={{ color: '#635E58' }}>
            Collectivités :<br />plus que jamais à vos côtés !
          </h2>
          <p className="text-base mb-4 leading-relaxed" style={{ color: '#635E58' }}>
            France Mutuelle développe depuis plus de 40 ans des partenariats avec les collectivités locales et territoriales, et les établissements publics.
          </p>
          <p className="text-base mb-4 leading-relaxed" style={{ color: '#635E58' }}>
            Nous sommes présents dans plus de 787 collectivités locales et territoriales et protégeons plus de 26 000 personnes dans le cadre des contrats labellisés.
          </p>
          <p className="text-base mb-6 leading-relaxed" style={{ color: '#635E58' }}>
            Nos chargés d'affaires vous conseillent et vous accompagnent dans la protection de vos agents.
          </p>
          <a href="#" className="text-[#E21B1B] text-base font-semibold flex items-center gap-2 hover:gap-3 transition-all group">
            <span>En savoir plus sur notre accompagnement</span>
            <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}