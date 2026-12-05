import React from 'react';
import '../pages/MenuPage.css';
import { useLanguage } from '../i18n/language';

interface MenuSectionProps {
  onNavigate?: (sectionId: string) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = () => {
  const { t, dir } = useLanguage();

  return (
    <section id="menu" className="menu-page w-full relative sm:pb-[1.5cm]" dir={dir}>
      <div
        id="menu-poster"
        className="menu-replacement"
      >
        <img
          src={t('/images/menu-opening-soon-ar.jpg', '/images/menu-opening-soon-en.jpg')}
          alt={t('هاجس — الافتتاح قريباً', 'Hajiss — Opening soon')}
        />
      </div>
    </section>
  );
};
