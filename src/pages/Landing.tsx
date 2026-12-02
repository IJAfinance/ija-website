import HeroCanvas from '../components/HeroCanvas';
import { useLanguage } from '../i18n/LanguageContext';

export default function Landing() {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <HeroCanvas />
        <div className="hero__fade" />
      </div>
      <h1 className="heading-2xl hero__title">{t('landing.title')}</h1>
    </section>
  );
}
