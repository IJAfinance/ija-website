import { useLanguage } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/translations';

export default function LanguageSelect() {
  const { lang, setLang, t } = useLanguage();

  return (
    <select
      className="lang-select"
      aria-label={t('lang.label')}
      title={t('lang.label')}
      value={lang}
      onChange={(event) => setLang(event.target.value as Lang)}
    >
      <option value="en">{t('lang.en')}</option>
      <option value="ko">{t('lang.ko')}</option>
    </select>
  );
}
