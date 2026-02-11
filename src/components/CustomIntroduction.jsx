import React from 'react';

const CustomIntroduction = () => {
    return (
        <div className="block-introduction alignfull has-global-padding block-introduction--with-bg has-gradient-background">
            <svg className="home__introduction-path-anim" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1796 900" xmlSpace="preserve">
                <path d="M1679.5 1055c20.7-202.6 58.4-576.6 65.8-632.6 17.1-131-76.6-304.5-271.1-304.5-92.7 0-170.8 45.9-223.3 114.2-26.1 30.1-52.2 60.3-78.3 90.5-58.7 67.7-397.1 458.7-576.6 666l1083.5 66.4z" fill="none" stroke="#fff" strokeWidth="2" strokeMiterlimit="10" />
            </svg>
            <picture>
                <source srcSet="https://www.francemutuelle.fr/wp-content/uploads/2023/06/home-hero-mobile-1-360x630.jpg 360w, https://www.francemutuelle.fr/wp-content/uploads/2023/06/home-hero-mobile-1-171x300.jpg 171w, https://www.francemutuelle.fr/wp-content/uploads/2023/06/home-hero-mobile-1-433x758.jpg 433w, https://www.francemutuelle.fr/wp-content/uploads/2023/06/home-hero-mobile-1.jpg 540w" media="(max-width: 991px)" />
                <img fetchPriority="high" decoding="async" width="2560" height="1177" src="https://www.francemutuelle.fr/wp-content/uploads/2023/05/couv-home2-scaled.jpg" className="block-introduction__image has-lazy-load-disabled" alt="" sizes="100vw" srcSet="https://www.francemutuelle.fr/wp-content/uploads/2023/05/couv-home2-scaled.jpg 2560w, https://www.francemutuelle.fr/wp-content/uploads/2023/05/couv-home2-300x138.jpg 300w, https://www.francemutuelle.fr/wp-content/uploads/2023/05/couv-home2-1024x471.jpg 1024w, https://www.francemutuelle.fr/wp-content/uploads/2023/05/couv-home2-768x353.jpg 768w, https://www.francemutuelle.fr/wp-content/uploads/2023/05/couv-home2-1536x706.jpg 1536w, https://www.francemutuelle.fr/wp-content/uploads/2023/05/couv-home2-2048x941.jpg 2048w" />
            </picture>
            <div className="block-introduction__content has-block-layout">
                <h1 className="wp-block-heading block-h1">
                    La mutuelle engagée <br />
                    à vos côtés, à chaque <br />étape de votre vie
                </h1>
                <div className="wp-block-buttons is-layout-flex wp-block-buttons-is-layout-flex">
                    <div className="wp-block-button is-style-default">
                        <a className="wp-block-button__link wp-element-button" href="https://www.francemutuelle.fr/quel-est-votre-profil/">Trouver mon offre santé</a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CustomIntroduction
