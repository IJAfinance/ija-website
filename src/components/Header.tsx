import { Link, NavLink } from 'react-router-dom';
import { useScrollHeader } from '../hooks/useScrollHeader';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSelect from './LanguageSelect';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const hidden = useScrollHeader();
  const { t } = useLanguage();

  return (
    <header className={hidden ? 'header header--hidden' : 'header'}>
      <div className="header__inner">
        <Link to="/" className="header__logo" aria-label={t('header.home')}>
          <img
            src="/logoyy.png"
            alt="IJA"
            className="header__logo-img"
            width="32"
            height="32"
          />
        </Link>

        <nav className="header__nav">
          <NavLink
            to="/docs"
            className={({ isActive }) => `header__link${isActive ? ' is-active' : ''}`}
          >
            {t('nav.docs')}
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `header__link${isActive ? ' is-active' : ''}`}
          >
            {t('nav.about')}
          </NavLink>
        </nav>

        <div className="header__actions">
          <LanguageSelect />
          <ThemeToggle />
          <button type="button" className="btn btn--primary" disabled>
            {t('nav.launchApp')}
          </button>
        </div>
      </div>
    </header>
  );
}
