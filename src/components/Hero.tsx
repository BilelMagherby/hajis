import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/language';

// `srcEn` swaps in an English-signage version of a slide when the site is in English.
const heroImages: { src: string; srcEn?: string; position?: string; alt: string; altEn: string }[] = [
  {
    src: '/images/hero-storefront-day-ar.jpg',
    srcEn: '/images/hero-storefront-day-en.jpg',
    alt: 'واجهة مقهى هاجس الخارجية نهاراً',
    altEn: 'The Hajiss café storefront by day',
  },
  {
    src: '/images/hero-opening-espresso-ar.jpg',
    srcEn: '/images/hero-opening-espresso-en.jpg',
    // The wording sits on the left edge of these photos: keep it in view when the frame is narrower.
    position: 'object-left',
    alt: 'الافتتاح قريباً — هاجس',
    altEn: 'Opening soon — Hajiss',
  },
  {
    src: '/images/hero-lounge-day-ar.jpg',
    srcEn: '/images/hero-lounge-day-en.jpg',
    alt: 'صالة مقهى هاجس الداخلية المضيئة',
    altEn: 'The bright Hajiss indoor lounge',
  },
  {
    src: '/images/hero-espresso-corner-ar.jpg',
    srcEn: '/images/hero-espresso-corner-en.jpg',
    alt: 'ركن الإسبريسو في هاجس',
    altEn: 'The Hajiss espresso corner',
  },
];

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  // Slow connections get the first photo sooner: the other slides load a moment later.
  const [loadAllSlides, setLoadAllSlides] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 20000); // 20 seconds

    const slidesTimer = setTimeout(() => setLoadAllSlides(true), 3000);

    return () => {
      clearInterval(timer);
      clearTimeout(slidesTimer);
    };
  }, []);

  return (
    <section
      id="hero"
      className="hero-frame relative flex w-full items-center overflow-hidden bg-[var(--color-brand-black)] select-none aspect-[16/10] sm:aspect-auto sm:min-h-[420px] sm:h-[calc(100svh-4rem)]"
    >
      <div className="absolute inset-0 overflow-hidden">
        {heroImages.map((image, index) => (loadAllSlides || index === currentIndex) && (
          <img
            key={image.src}
            src={image.srcEn ? t(image.src, image.srcEn) : image.src}
            alt={t(image.alt, image.altEn)}
            draggable={false}
            className={`hero-slide-image absolute inset-0 h-full w-full object-cover ${image.position ?? 'object-center'} brightness-115 contrast-115 saturate-115 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100 z-0' : 'opacity-0 -z-10'
            }`}
          />
        ))}

        <div className="pointer-events-none absolute inset-0 z-1 bg-gradient-to-t from-[rgb(var(--color-brand-black-rgb)_/_0.3)] via-transparent to-[rgb(var(--color-brand-black-rgb)_/_0.1)]" />
        <div className="pointer-events-none absolute inset-0 z-1 bg-gradient-to-r from-[rgb(var(--color-brand-black-rgb)_/_0.15)] via-transparent to-[rgb(var(--color-brand-black-rgb)_/_0.15)]" />
      </div>

      <div className="absolute inset-0 grain-overlay pointer-events-none z-10 opacity-30" />

      {/* Navigation Indicators */}
      <div className="absolute bottom-3 sm:bottom-6 inset-x-0 mx-auto w-fit z-20 flex items-center gap-2 sm:gap-2.5 bg-black/40 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-white/10">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={t(`الانتقال إلى الصورة ${index + 1}`, `Go to slide ${index + 1}`)}
            className={`transition-all duration-300 rounded-full ${
              index === currentIndex
                ? 'w-5 sm:w-7 h-1.5 sm:h-2 bg-[var(--color-brand-gold,#d4af37)] shadow-sm'
                : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
