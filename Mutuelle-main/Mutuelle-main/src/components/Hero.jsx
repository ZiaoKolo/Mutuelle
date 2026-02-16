
const heroImg =
  "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80";

export default function Hero() {
  return (
    <section className="w-full flex-1 flex flex-col relative overflow-hidden" style={{ fontFamily: "'Arial Narrow', Arial, sans-serif" }}>
      {/* Hero principal */}
      <div className="relative bg-gradient-to-r from-[#FF6500] via-[#F21F22] to-[#E52638] w-full flex-1 flex items-center min-h-[calc(100vh-128px)]">

        {/* Contenu texte – gauche */}
        <div className="relative z-10 w-full lg:w-[70%] pl-6 sm:pl-10 md:pl-16 lg:pl-24 pr-8 flex flex-col justify-center h-full pt-12 pb-24">

          <h1 className="text-white text-[50px] sm:text-[60px] md:text-[80px] lg:text-[96px] leading-[1] font-light tracking-tighter" style={{ fontFamily: "'Arial Narrow', Arial, sans-serif" }}>
            La mutuelle engagée
            <br />
            à vos côtés, à chaque
            <br />
            étape de votre vie
          </h1>

          <div className="mt-12">
            <a
              href="/offre-sante"
              className="inline-block px-10 py-3 bg-white text-[#FF4717] text-xl font-bold rounded-xl hover:text-white hover:bg-[#FF4717] hover:border-2  hover:border-white transition-colors"
            >
              Trouver mon offre santé
            </a>
          </div>

        </div>

        {/* Image – droite */}
        <div className="hidden md:block absolute top-0 right-0 bottom-0 w-[55%] h-full bg-transparent z-0 pointer-events-none">
          <div className="w-full h-full relative overflow-hidden"
            style={{
              borderRadius: '78% 22% 0% 100% / 100% 26% 74% 0%',
              marginLeft: 'auto',
              width: '100%'
            }}>
            <img src={heroImg} className="w-full h-full object-cover object-center" alt="Hero" />
          </div>
        </div>


        {/* Mobile Overlay */}
        <div className="md:hidden absolute inset-0 opacity-20 z-0">
          <img
            src={heroImg}
            alt="Père et fils heureux"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Bandeau Actualités - Intégré en bas */}
      <div className="absolute bottom-10 left-0 right-0 z-20">
        <div className="flex items-center text-white px-6 sm:px-10 md:pl-16 lg:pl-24">
          <div className="shrink-0 pr-6 border-r border-white">
            <span className="text-xl md:text-3xl font-normal">Actualités</span>
          </div>
          <div className="overflow-hidden ml-6 flex-1">
            <div className="whitespace-nowrap animate-scroll flex items-center">
              <span className="mr-8 text-lg md:text-xl font-light">Prévention hivernale : conseils santé et bien-être</span>
              <span className="mr-8 text-lg md:text-xl font-light">|</span>
              <span className="mr-8 text-lg md:text-xl font-light">Nouveau service de téléconsultation disponible 24/7</span>
              <span className="mr-8 text-lg md:text-xl font-light">|</span>
              <span className="mr-8 text-lg md:text-xl font-light">Comprendre votre tableau de garanties en 5 minutes</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>

    </section>
  );
}
