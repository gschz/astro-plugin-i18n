import {
  changeLanguage,
  getCurrentLanguage,
  setupLanguageObserver,
  t,
} from '@gschz/astro-plugin-i18n/client';

interface DemoControlsOptions {
  statusSelector?: string;
  buttonEsSelector?: string;
  buttonEnSelector?: string;
}

export function initDemoI18nControls(
  options: DemoControlsOptions = {},
): () => void {
  const {
    statusSelector = '#client-status',
    buttonEsSelector = '#lang-es',
    buttonEnSelector = '#lang-en',
  } = options;

  const status = document.querySelector<HTMLElement>(statusSelector);
  const buttonEs = document.querySelector<HTMLButtonElement>(buttonEsSelector);
  const buttonEn = document.querySelector<HTMLButtonElement>(buttonEnSelector);

  const updateActiveButtons = () => {
    const lang = getCurrentLanguage();
    buttonEs?.classList.toggle('active', lang === 'es');
    buttonEn?.classList.toggle('active', lang === 'en');
  };

  const renderStatus = () => {
    if (!status) {
      return;
    }

    status.textContent = `${getCurrentLanguage()}: ${t('controls.clientStatus')}`;
    updateActiveButtons();
  };

  const unsubscribeObserver = setupLanguageObserver(() => {
    renderStatus();
  });

  const handleEs = () => {
    void changeLanguage('es');
    renderStatus();
  };

  const handleEn = () => {
    void changeLanguage('en');
    renderStatus();
  };

  buttonEs?.addEventListener('click', handleEs);
  buttonEn?.addEventListener('click', handleEn);

  renderStatus();

  return () => {
    unsubscribeObserver();
    buttonEs?.removeEventListener('click', handleEs);
    buttonEn?.removeEventListener('click', handleEn);
  };
}
