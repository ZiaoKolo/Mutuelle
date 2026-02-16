// TODO: remplacer par l'image locale quand disponible
const imgPrevention = "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=1200&q=80";

export default function PreventionHivernale() {
  return (
    <section className="w-full bg-[#F5F0EB] py-12 px-4">
      <div className="max-w-[1800px] mx-auto rounded-2xl overflow-hidden relative min-h-[420px] flex items-center">
        {/* Image de fond */}
        <img
          src={imgPrevention}
          alt="Prévention hivernale"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black/40" />
        {/* Contenu */}
        <div className="relative z-10 pl-20 py-16 max-w-xl">
          <h2 className="text-white text-5xl font-light mb-6">Prévention hivernale</h2>
          <p className="text-white text-xl font-light mb-8">
            Découvrez nos guides et articles et adoptez les bons réflexes
            pour protéger votre santé et celle de vos proches durant l’hiver.
          </p>
          <a
            href="/prevention-hivernale"
            className="inline-block px-10 py-4 bg-white rounded-xl text-lg text-gray-800 font-medium hover:bg-gray-100 transition"
          >
            Voir tous nos contenus dédiés
          </a>
        </div>
      </div>
    </section>
  );
}
