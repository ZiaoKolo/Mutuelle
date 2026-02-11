
import imgWebinar from "../assets/FaisonsConnaissance.jpg";

export default function Webinars() {
  return (
    <section className="w-full bg-[#F5F0EB] py-16 px-0 flex justify-center items-center">
      <div className="max-w-[1700px] w-full mx-auto flex flex-col md:flex-row items-center rounded-3xl overflow-hidden min-h-[520px]">
        {/* Image arche à gauche */}
        <div className="flex-1 flex items-center justify-center bg-[#F5F0EB] h-full">
          <div
            className="hidden md:block"
            style={{
              width: '480px',
              height: '600px',
              overflow: 'hidden',
              borderTopLeftRadius: '50% 50%',
              borderTopRightRadius: '50% 50%',
              borderBottomLeftRadius: '40px',
              borderBottomRightRadius: '40px',
              background: '#F5F0EB',
            }}
          >
            <img
              src={imgWebinar}
              alt="Webinar France Mutuelle"
              className="w-full h-full object-cover"
              style={{objectPosition: 'center top'}}
            />
          </div>
        </div>
        {/* Contenu texte */}
        <div className="flex-1 flex flex-col justify-center items-start px-8 md:px-20 py-12">
          <h2 className="text-6xl font-light text-gray-700 mb-8">Découvrez nos Webinars</h2>
          <p className="text-xl text-gray-600 mb-6 max-w-2xl">
            Chez France Mutuelle, nous vous proposons des webinars pour vous informer et répondre à toutes vos questions sur l’assurance santé.
          </p>
          <p className="text-xl text-gray-600 mb-6 max-w-2xl">
            Nos sessions, animées par des experts, couvrent une gamme variée de thèmes essentiels.
          </p>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl">
            Vous avez manqué une session ? Pas de souci, tous nos webinars sont enregistrés et disponibles en replay.
          </p>
          <a
            href="/webinars"
            className="px-10 py-4 rounded-xl text-lg font-semibold text-white bg-gradient-to-r from-[#FF6600] to-[#E21B1B] hover:opacity-90 transition"
          >
            Découvrir
          </a>
        </div>
      </div>
    </section>
  );
}
