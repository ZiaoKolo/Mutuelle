
const imgExpertise = "https://www.francemutuelle.fr/wp-content/uploads/2023/06/BANNIERE-DU-BAS-HOME-MOBILE.jpg";

export default function ExpertiseSante() {
  return (
    <section className="w-full bg-[#F5F0EB] py-12 px-4">
      <div className="max-w-[1800px] mx-auto rounded-2xl overflow-hidden relative min-h-[520px] flex items-center">
        {/* Image de fond */}
        <img
          src={imgExpertise}
          alt="Expertise santé France Mutuelle"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black/30" />
        {/* Contenu */}
        <div className="relative z-10 pl-24 py-16 max-w-2xl">
          <h2 className="text-white text-5xl font-light mb-6 leading-tight">
            L’expertise santé
            <br />France Mutuelle
          </h2>
          <p className="text-white text-lg font-light mb-8">
            Spécialiste de la santé depuis plus de 85 ans,<br />
            France Mutuelle propose des solutions santé et
            un accompagnement adapté à chacun tout au long de sa vie
          </p>
          <ul className="mb-10 space-y-5">
            <li className="flex items-start gap-3 text-white text-lg">
              <svg className="w-7 h-7 flex-shrink-0" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" strokeOpacity=".5" /><path d="M7 13l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Des complémentaires santé spécifiquement adaptées à vos besoins
            </li>
            <li className="flex items-start gap-3 text-white text-lg">
              <svg className="w-7 h-7 flex-shrink-0" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" strokeOpacity=".5" /><path d="M7 13l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Des conseillers mutualistes à votre écoute<br />pour répondre à toutes vos questions
            </li>
            <li className="flex items-start gap-3 text-white text-lg">
              <svg className="w-7 h-7 flex-shrink-0" fill="none" stroke="white" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" strokeOpacity=".5" /><path d="M7 13l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              + de 80 000 personnes protégées<br />qui nous accordent leur confiance
            </li>
          </ul>
          <a
            href="/pourquoi-france-mutuelle"
            className="inline-block px-10 py-4 bg-white rounded-xl text-lg text-gray-800 font-medium hover:bg-gray-100 transition"
          >
            Découvrir pourquoi choisir France Mutuelle
          </a>
        </div>
      </div>
    </section>
  );
}
