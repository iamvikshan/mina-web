import Router, { useRouter } from 'next/router';

import { initI18n, initLanguages } from '@/utils/i18n';

/**
 * Supported languages
 */
export type Languages = 'en' | 'cn' | 'ja';
export const { languages, names } = initLanguages<Languages>({
  en: 'English',
  cn: '中文',
  ja: '日本語',
});

export const provider = initI18n<Languages>({
  useLang: () => {
    const router = useRouter();
    return (router.locale as Languages) ?? 'en';
  },
});

export function useLang() {
  const lang = provider.useLang();
  return {
    lang,
    setLang(lang: Languages) {
      const path = Router.asPath;

      Router.push(path, path, { locale: lang });
    },
  };
}
