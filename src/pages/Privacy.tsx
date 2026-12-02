import { useLanguage } from '../i18n/LanguageContext';

export default function Privacy() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: 20 }}>{t('privacy.eyebrow')}</div>
          <h1 className="page-hero__title">{t('privacy.title')}</h1>
          <p className="page-hero__sub">{t('privacy.sub')}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>{t('privacy.overview.heading')}</h2>
            <p>{t('privacy.overview.body')}</p>

            <h2>{t('privacy.info.heading')}</h2>
            <p>{t('privacy.info.body')}</p>

            <h2>{t('privacy.storage.heading')}</h2>
            <p>{t('privacy.storage.body')}</p>

            <h2>{t('privacy.thirdparty.heading')}</h2>
            <p>{t('privacy.thirdparty.body')}</p>

            <h2>{t('privacy.contact.heading')}</h2>
            <p>{t('privacy.contact.body')}</p>
          </div>
        </div>
      </section>
    </>
  );
}
