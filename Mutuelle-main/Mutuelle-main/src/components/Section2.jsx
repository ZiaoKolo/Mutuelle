import imgParticulier from "../assets/home-particulier-768x636.jpg";
import imgAgent from "../assets/home-agent-et-collectivite-768x857.jpg";
import imgIndependant from "../assets/independant.jpg";
import imgEntreprise from "../assets/portrait-dun-chef-dentreprise.jpg";

const cards = [
  {
    title: "Particulier",
    description:
      "Faites le choix d'une complémentaire santé qui vous ressemble",
    image: imgParticulier,
    link: "/particulier",
  },
  {
    title: "Agent et\nCollectivité",
    description:
      "Se protéger et protéger ses proches face aux aléas de la vie",
    image: imgAgent,
    link: "/agent-collectivite",
  },
  {
    title: "Indépendant",
    description:
      "Une mutuelle faite pour les pros, dédiée aux travailleurs non-salariés",
    image: imgIndependant,
    link: "/independant",
  },
  {
    title: "Entreprise",
    description:
      "Découvrez l'offre qui s'adapte à vos besoins et à ceux de vos salariés",
    image: imgEntreprise,
    link: "/entreprise",
  },
];

export default function Section2() {
  return (
    <section className="w-full bg-[#F5F0EB] py-16 px-10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <a
            key={card.title}
            href={card.link}
            className="group relative block rounded-2xl overflow-hidden aspect-[3/4] bg-gray-200"
          >
            {/* Image */}
            <img
              src={card.image}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Dégradé bas */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

            {/* Contenu texte */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-2xl font-semibold leading-tight whitespace-pre-line">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-snug opacity-90">
                {card.description}
              </p>
              <span className="mt-3 inline-flex items-center text-sm font-medium group-hover:underline">
                Découvrez les offres
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}