import imgConseillere from "../assets/FaisonsConnaissance.jpg";

export default function FaisonsConnaissance() {
  return (
    <section className="w-full bg-[#F5F0EB] py-20 px-10">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Image avec forme arche */}
        <div className="w-full lg:w-[45%] flex justify-center">
          <div
            className="w-[420px] h-[500px] overflow-hidden"
            style={{
              borderRadius: "50% 50% 8px 8px / 40% 40% 4px 4px",
            }}
          >
            <img
              src={imgConseillere}
              alt="Conseillère au téléphone"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Contenu droite */}
        <div className="w-full lg:w-[55%]">
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 leading-tight">
            Faisons connaissance !
            <br />
            Nos conseillers sont
            <br />
            <span className="text-[#E8611A] italic">à votre écoute</span>
          </h2>

          {/* Par téléphone + Par écrit */}
          <div className="mt-10 flex flex-col sm:flex-row gap-10">
            {/* Par téléphone */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">
                Par téléphone
              </h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Nos conseillers vous répondent
                <br />
                du lundi au vendredi de 9h à 18h
              </p>
              <a
                href="tel:+33000000000"
                className="mt-4 inline-block px-6 py-3 bg-[#E8611A] rounded-full text-white text-sm font-medium hover:bg-[#d4550f] transition"
              >
                Appeler un conseiller
              </a>
            </div>

            {/* Séparateur */}
            <div className="hidden sm:block w-px bg-gray-300" />

            {/* Par écrit */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900">Par écrit</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Écrivez-nous un mail, un courrier,
                <br />
                nos conseillers vous répondent
              </p>
              <a
                href="/contact"
                className="mt-4 inline-block px-6 py-3 border border-gray-400 rounded-full text-gray-800 text-sm font-medium hover:bg-gray-100 transition"
              >
                Envoyer un message
              </a>
            </div>
          </div>

          {/* Lien agence */}
          <p className="mt-8 text-sm text-gray-600 leading-relaxed">
            Vous êtes en Île de France ?
            <br />
            Venez nous rencontrer,{" "}
            <a
              href="/agence"
              className="underline text-gray-800 hover:text-[#E8611A] transition"
            >
              notre agence vous accueille
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
