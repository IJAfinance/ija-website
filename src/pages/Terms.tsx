import { useLanguage } from '../i18n/LanguageContext';

export default function Terms() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 20 }}>{t('terms.eyebrow')}</div>
          <h1 className="page-hero__title">{t('terms.title')}</h1>
          <p className="page-hero__sub">{t('terms.sub')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>{t('terms.overview.heading')}</h2>
            <p>{t('terms.overview.body')}</p>

            <h2>{t('terms.use.heading')}</h2>
            <p>{t('terms.use.body')}</p>

            <h2>{t('terms.risks.heading')}</h2>
            <p>{t('terms.risks.body')}</p>

            <h2>{t('terms.warranty.heading')}</h2>
            <p>{t('terms.warranty.body')}</p>

            <h2>{t('terms.liability.heading')}</h2>
            <p>{t('terms.liability.body')}</p>

            <h2>{t('terms.changes.heading')}</h2>
            <p>{t('terms.changes.body')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
