import { useLanguage } from '../i18n/LanguageContext';

export default function Docs() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 20 }}>{t('docs.eyebrow')}</div>
          <h1 className="page-hero__title">{t('docs.title')}</h1>
          <p className="page-hero__sub">{t('docs.sub')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>{t('docs.overview.heading')}</h2>
            <p>{t('docs.overview.body')}</p>

            <h2>{t('docs.lending.heading')}</h2>
            <p>{t('docs.lending.body')}</p>

            <h2>{t('docs.borrowing.heading')}</h2>
            <p>{t('docs.borrowing.body')}</p>

            <h2>{t('docs.contracts.heading')}</h2>
            <p>{t('docs.contracts.body')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
