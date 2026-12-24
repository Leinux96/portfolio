import type { Locale } from './schema'

// Global site config. TODO(leonardo): add LinkedIn when ready.
export const site = {
  name: 'Leonardo Chiaramonti',
  url: 'https://leonardochiaramonti.is-a.dev',
  email: 'leochiaramonti@gmail.com',
  github: 'https://github.com/Leinux96',
  linkedin: undefined as string | undefined,
  cvPath: {
    en: '/cv/Leonardo_Chiaramonti_CV_EN.pdf',
    it: '/cv/Leonardo_Chiaramonti_CV.pdf',
  } satisfies Record<Locale, string>,
}
