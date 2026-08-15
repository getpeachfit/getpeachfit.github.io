export const PROFILE_LANGS = Object.freeze({
  peachfit_kr: 'ko',
  peachfit_app: 'en',
  peachfit_japan: 'ja',
  peachfit_tw: 'zh-Hant',
});

const GOOGLE_PLAY_LANGS = Object.freeze({
  ko: 'ko',
  en: 'en',
  ja: 'ja',
  'zh-Hant': 'zh-TW',
});

function normalizeLocale(value) {
  const locale = String(value ?? '').trim().replaceAll('_', '-').toLowerCase();
  if (locale === 'ko' || locale.startsWith('ko-')) return 'ko';
  if (locale === 'en' || locale.startsWith('en-')) return 'en';
  if (locale === 'ja' || locale.startsWith('ja-')) return 'ja';
  if (
    locale === 'zh-hant' ||
    locale === 'zh-tw' ||
    locale === 'zh-hk' ||
    locale === 'zh-mo'
  ) {
    return 'zh-Hant';
  }
  return null;
}

export function resolvePageLocale(search, deviceLanguages = []) {
  const requested = new URLSearchParams(search).get('lang');
  const explicitLocale = normalizeLocale(requested);
  if (explicitLocale !== null) return explicitLocale;

  for (const language of deviceLanguages) {
    const locale = normalizeLocale(language);
    if (locale !== null) return locale;
  }
  return 'en';
}

export function getStoreLinks(locale) {
  const resolvedLocale = normalizeLocale(locale) ?? 'en';
  return {
    appStore: 'https://apps.apple.com/app/id6787125749',
    googlePlay:
      'https://play.google.com/store/apps/details?id=com.getpeachfit.app&hl=' +
      GOOGLE_PLAY_LANGS[resolvedLocale],
  };
}
