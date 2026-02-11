import React from 'react';

const CustomScrollingNews = () => {
    return (
        <div className="block-scrolling-news has-global-padding alignfull">
            <div className="block-scrolling-news__inner layout-width">
                <div className="block-scrolling-news__title">Actualités</div>
                <div className="block-scrolling-news__list-drawer js-scrolling-list-drawer">
                    <div className="block-scrolling-news__list">
                        <a className="block-scrolling-news__item custom-theme-paragraph-light" href="https://www.francemutuelle.fr/prevention-hivernale/">Prévention hivernale : conseils santé et bien-être</a>

                        <a className="block-scrolling-news__item custom-theme-paragraph-light" href="https://www.francemutuelle.fr/prevention-hivernale/">Prévention hivernale : conseils santé et bien-être</a>
                        <a className="block-scrolling-news__item custom-theme-paragraph-light" href="https://www.francemutuelle.fr/prevention-hivernale/">Prévention hivernale : conseils santé et bien-être</a>
                        <a className="block-scrolling-news__item custom-theme-paragraph-light" href="https://www.francemutuelle.fr/prevention-hivernale/">Prévention hivernale : conseils santé et bien-être</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomScrollingNews;
