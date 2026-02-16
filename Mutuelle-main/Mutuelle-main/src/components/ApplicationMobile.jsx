
const imgApp = "https://www.francemutuelle.fr/wp-content/uploads/2023/10/apli.png";
const imgAppStore = "https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg";
const imgGooglePlay = "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg";

export default function ApplicationMobile() {
  return (
    <section className="w-full bg-gradient-to-r from-[#FF6500] via-[#F21F22] to-[#E52638] py-0 px-0 flex justify-center items-center">
      <div className="w-full max-w-[1800px] mx-auto my-12 rounded-2xl" style={{ padding: '0 0 0 0' }}>
        <div className="flex flex-col lg:flex-row items-center min-h-[520px]" style={{ padding: '0 0 0 0' }}>
          {/* Bloc gauche */}
          <div className="flex-1 flex flex-col justify-center items-center lg:items-start pl-0 lg:pl-24 pt-16 pb-16">
            <div className="text-white text-xl font-semibold mb-6 w-full lg:w-auto text-center lg:text-left">Application mobile</div>
            <h2 className="text-white text-6xl font-light mb-8 leading-tight w-full lg:w-auto text-center lg:text-left">
              Votre mutuelle à portée<br />de main
            </h2>
            <div className="flex gap-4 mb-8 justify-center lg:justify-start w-full lg:w-auto">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src={imgAppStore} alt="Disponible sur App Store" className="h-14" />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <img src={imgGooglePlay} alt="Disponible sur Google Play" className="h-14" />
              </a>
            </div>
            <div className="text-white text-lg font-medium mb-2 w-full lg:w-auto text-center lg:text-left">
              <span className="font-bold">95%*</span> de nos adhérents sont satisfaits de ce service
            </div>
            <div className="text-white/90 text-base mb-2 w-full lg:w-auto text-center lg:text-left">*Etude MOAI 2023</div>
          </div>
          {/* Bloc droite : mockup */}
          <div className="flex-1 flex justify-center items-center pr-0 lg:pr-24 pt-10 pb-10">
            <img
              src={imgApp}
              alt="Application mobile France Mutuelle"
              className="max-h-[420px] w-auto drop-shadow-2xl"
              style={{ maxWidth: 370 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
