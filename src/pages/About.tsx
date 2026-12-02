import { useLanguage } from '../i18n/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 20 }}>{t('about.eyebrow')}</div>
          <h1 className="page-hero__title">{t('about.title')}</h1>
          <p className="page-hero__sub">{t('about.sub')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>{t('about.mission.heading')}</h2>
            <p>{t('about.mission.body')}</p>

            <h2>{t('about.why.heading')}</h2>
            <p>{t('about.why.body')}</p>

            <h2>{t('about.roadmap.heading')}</h2>
            <p>{t('about.roadmap.body')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
