import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function AgencePage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white">
            {/* Breadcrumb */}
            <div className="bg-white border-b">
                <div className="max-w-[1360px] mx-auto px-4 lg:px-8 py-4">
                    <nav className="flex text-sm">
                        <Link to="/" className="text-gray-500 hover:text-[#E52638] transition-colors">Accueil</Link>
                        <span className="mx-3 text-gray-300">/</span>
                        <span className="text-[#2E2B28] font-medium">Agence</span>
                    </nav>
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative h-[400px] md:h-125 overflow-hidden">
                <img
                    src="https://www.francemutuelle.fr/wp-content/uploads/2023/05/couv-agence-1440x635.jpg"
                    alt="Agence France Mutuelle"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#2E2B28]/80 via-[#2E2B28]/40 to-transparent">
                    <div className="max-w-[1360px] mx-auto px-4 lg:px-8 h-full flex items-center">
                        <div className="text-white max-w-2xl px-4 sm:px-0 animation-slide-up">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                                Notre agence vous accueille toute l'année
                            </h1>
                            <p className="text-xl md:text-2xl font-light text-gray-200">
                                Venez rencontrer nos experts en mutuelle et prévoyance.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="max-w-[1360px] mx-auto px-4 lg:px-8 py-20">
                {/* Introduction */}
                <section className="mb-24">
                    <div className="max-w-4xl">
                        <div className="w-20 h-1 bg-[#E52638] mb-8"></div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2E2B28] mb-8 leading-tight">
                            Poussez la porte et entrez…
                        </h2>
                        <div className="space-y-6 text-xl text-gray-600 leading-relaxed">
                            <p>
                                Cette agence a été conçue pour vous, pour mieux vous accueillir, vous renseigner
                                et vous recevoir en rendez-vous personnel. Elle incarne nos valeurs de proximité
                                et d'écoute à votre égard et notre objectif permanent de qualité de service.
                            </p>
                            <p>
                                Se rendre en agence France Mutuelle c'est rencontrer un vrai conseiller,
                                spécialiste de la complémentaire santé et de la prévoyance.
                            </p>
                        </div>
                    </div>
                </section>
                {/* Agency Info with Image */}
                <section className="mb-24">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <h2 className="text-3xl md:text-4xl font-bold text-[#2E2B28] mb-8">
                                L'agence Paris 2
                            </h2>
                            <div className="bg-[#F9F7F5] rounded-3xl p-8 mb-10 border border-[#F1EEE9]">
                                <div className="space-y-6 text-lg text-gray-700">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#E52638]/10 flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5 text-[#E52638]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-bold text-[#2E2B28] text-xl">10 rue du 4 septembre</p>
                                            <p className="text-gray-500">75002 Paris</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-[#E52638]/10 flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5 text-[#E52638]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-bold text-[#2E2B28]">Horaires d'ouverture</p>
                                            <p className="text-[#E52638] font-medium">Lundi au Vendredi</p>
                                            <p className="text-gray-500">10h – 13h / 14h – 16h</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <a
                                href="https://www.google.fr/maps/place/France+Mutuelle/@48.8693992,2.3382238,15z/data=!4m2!3m1!1s0x0:0xd893f6d10330f860"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-3 bg-gradient-to-r from-[#E52638] to-[#FF6500] text-white px-10 py-4 rounded-full font-bold hover:shadow-xl hover:translate-y-[-2px] transition-all active:scale-[0.98] uppercase tracking-wider text-sm"
                            >
                                <span>Consulter le plan</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </a>
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="relative">
                                <div className="absolute -inset-4 bg-gradient-to-tr from-[#E52638]/20 to-[#FF6500]/20 rounded-[40px] blur-2xl"></div>
                                <div className="relative rounded-[40px] overflow-hidden shadow-2xl">
                                    <img
                                        src="https://www.francemutuelle.fr/wp-content/uploads/2023/05/mon-agence-site-549x690.jpg"
                                        alt="Agence France Mutuelle"
                                        className="w-full h-auto"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Testimonial */}
                <section className="bg-gradient-to-br from-[#FDF2F2] to-[#FFF9F5] rounded-[40px] p-8 md:p-16 mb-24 border border-[#F1EEE9] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#E52638]/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    <div className="grid lg:grid-cols-[200px,1fr] gap-12 items-center relative z-10">
                        <div className="flex justify-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-[#E52638] rounded-full blur-xl opacity-20 transform scale-110"></div>
                                <img
                                    src="https://www.francemutuelle.fr/wp-content/uploads/2024/08/Collaboratrice-relation-adherent.-bis.jpg"
                                    alt="Sabrina Jeanningros"
                                    className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover shadow-2xl border-4 border-white relative z-10"
                                />
                                <div className="absolute -bottom-2 -right-2 bg-white p-3 rounded-full shadow-lg z-20">
                                    <svg className="w-6 h-6 text-[#E52638]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V4L14.017 3H16.017C18.7784 3 21.017 5.23858 21.017 8V15C21.017 18.3137 18.3307 21 15.017 21H14.017ZM3 21L3 18C3 16.8954 3.89543 16 5 16H8C8.55228 16 9 15.5523 9 15V9C9 8.44772 8.55228 8 8 8H5C3.89543 8 3 7.10457 3 6V4L3 3H5C7.76142 3 10 5.23858 10 8V15C10 18.3137 7.31371 21 4 21H3Z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div>
                            <blockquote className="text-2xl md:text-3xl lg:text-4xl text-[#2E2B28] font-light italic mb-8 leading-snug">
                                "J'accompagne nos adhérents en cultivant la proximité et la relation humaine.
                                Ma plus belle récompense c'est leur satisfaction"
                            </blockquote>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-[1px] bg-gray-300"></div>
                                <cite className="text-gray-900 font-bold not-italic text-lg">
                                    Sabrina JEANNINGROS <span className="font-normal text-gray-500 ml-2">Pôle fidélisation</span>
                                </cite>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Bottom Banner */}
                <section className="relative rounded-[40px] overflow-hidden min-h-[500px] shadow-2xl group">
                    <img
                        src="https://www.francemutuelle.fr/wp-content/uploads/2023/06/AGENCE-BANNIERE-DU-BAS-1360x504.jpg"
                        alt="Conseillers en agence"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#E52638] via-[#E52638]/90 to-transparent">
                        <div className="h-full flex items-center px-8 md:px-20 py-20 relative z-10">
                            <div className="text-white max-w-2xl px-4 sm:px-0">
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                                    Nos conseillers en agence sont à votre disposition.
                                </h2>
                                <div className="space-y-6 text-xl text-white/90 leading-relaxed font-light">
                                    <p>
                                        Dotée de plusieurs espaces, notre agence France Mutuelle répond à chacune
                                        de vos attentes.
                                    </p>
                                    <p>
                                        Bénéficiez, en toute convivialité, des conseils d'experts en fonction de
                                        vos besoins quel que soit votre statut : particulier, indépendant ou entreprise.
                                    </p>
                                </div>
                                <div className="mt-12">
                                    <button className="bg-white text-[#E52638] px-10 py-4 rounded-full font-bold hover:shadow-xl hover:translate-y-[-2px] transition-all active:scale-[0.98] uppercase tracking-wider text-sm">
                                        Prendre rendez-vous
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <style aria-hidden="true">{`
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animation-slide-up {
                    animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                main > section {
                    opacity: 0;
                    animation: slideUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                main > section:nth-child(1) { animation-delay: 0.1s; }
                main > section:nth-child(2) { animation-delay: 0.2s; }
                main > section:nth-child(3) { animation-delay: 0.3s; }
                main > section:nth-child(4) { animation-delay: 0.4s; }
            `}</style>
        </div>
    );
}
