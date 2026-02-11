const articles = [
  {
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80",
    title: "Le bien-être des salariés fait aussi du bien à l'entreprise",
    link: "#",
  },
  {
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80",
    title: "Ménopause et andropause, pas de panique",
    link: "#",
  },
  {
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80",
    title: "contrôler les écrans, un vrai enjeu de santé publique",
    link: "#",
  },
];

export default function ArticlesEtapesVie() {
  return (
    <section className="w-full bg-[#F5F0EB] py-12 px-0 flex justify-center">
      <div className="max-w-[1700px] w-full mx-auto">
        <div className="flex items-center justify-between mb-8 px-8">
          <h2 className="text-6xl font-light text-gray-700 leading-tight max-w-4xl">
            France Mutuelle vous accompagne
            <br />à chaque étape de votre vie
          </h2>
          <a href="#" className="text-[#E21B1B] text-lg font-semibold flex items-center gap-2 hover:underline">
            Tous nos articles
            <span className="text-2xl">→</span>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
          {articles.map((art, i) => (
            <a
              key={i}
              href={art.link}
              className="block group"
            >
              <div className="rounded-2xl overflow-hidden mb-4 h-[320px]">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="text-xl text-gray-700 font-light">
                {art.title}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
