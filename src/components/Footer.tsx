import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link to="/" className="footer__brand">IJA</Link>
            <p className="footer__tagline">{t('footer.tagline')}</p>
          </div>

          <div>
            <h4 className="footer__col-title">{t('footer.developers')}</h4>
            <ul className="footer__col">
              <li><Link to="/docs">{t('footer.documentation')}</Link></li>
              <li><span className="footer__disabled">{t('footer.github')}</span></li>
              <li><a href="https://sepolia-explorer.giwa.io" target="_blank" rel="noreferrer">{t('footer.giwaExplorer')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__col-title">{t('footer.resources')}</h4>
            <ul className="footer__col">
              <li><Link to="/about">{t('footer.about')}</Link></li>
              <li><a href="https://giwa.io" target="_blank" rel="noreferrer">{t('footer.giwa')}</a></li>
              <li><span className="footer__disabled">{t('footer.support')}</span></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__col-title">{t('footer.legal')}</h4>
            <ul className="footer__col">
              <li><Link to="/terms">{t('footer.terms')}</Link></li>
              <li><Link to="/privacy">{t('footer.privacy')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>{t('footer.copyright')}</span>
          <div className="footer__social">
            <span className="footer__disabled">Telegram</span>
            <span className="footer__disabled">Discord</span>
            <span className="footer__disabled">X</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
