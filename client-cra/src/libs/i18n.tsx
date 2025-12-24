// import { PropsWithChildren } from 'react';

// import enJson from '@i18n/locales/en/translation.json';
// import i18n from 'i18next';
// import { I18nextProvider, initReactI18next } from 'react-i18next';

// // eslint-disable-next-line import/no-named-as-default-member
// i18n
//   .use(initReactI18next) // passes i18n down to react-i18next
//   .init({
//     // the translations
//     // (tip move them in a JSON file and import them,
//     // or even better, manage them via a UI: https://react.i18next.com/guides/multiple-translation-files#manage-your-translations-with-a-management-gui)
//     resources: {
//       en: {
//         translation: enJson,
//       },
//     },
//     debug: process.env.NODE_ENV === 'development',
//     lng: 'en', // if you're using a language detector, do not define the lng option
//     fallbackLng: 'en',
//     interpolation: {
//       escapeValue: false, // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
//     },
//   });

// export function I18nProvider({ children }: PropsWithChildren) {
//   return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
// }
