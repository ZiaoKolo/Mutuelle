import imgCommune from "../assets/commune-et-parainage-femme.jpg";

export default function CommunePartenaire() {
  return (
    <section className="w-full bg-[#F5F0EB] py-16 px-10">
      <div className="max-w-[1400px] mx-auto relative rounded-3xl overflow-hidden min-h-[420px] flex items-center">
        {/* Image de fond */}
        <img
          src={imgCommune}
          alt="Commune et partenaire"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Contenu texte */}
        <div className="relative z-10 w-full max-w-[550px] px-16 py-20">
          <h2 className="text-white text-4xl md:text-5xl font-light italic leading-tight">
            Commune et
            <br />
            partenaire
          </h2>
          <p className="mt-6 text-white/90 text-lg font-light">
            Une mutuelle solidaire, accessible et personnalisée.
          </p>
          <p className="mt-4 text-white/80 text-base font-light leading-relaxed">
            Accompagnez chacun de vos membres et administrés avec
            une protection santé adaptée à leurs besoins.
          </p>
          <a
            href="/commune-partenaire"
            className="mt-8 inline-block px-8 py-3 bg-white rounded-md text-gray-800 text-base font-medium hover:bg-gray-100 transition"
          >
            Découvrir les offres
          </a>
        </div>
      </div>
    </section>
  );
}
