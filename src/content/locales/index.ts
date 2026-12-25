/**
 * Languages offered by the switch, in display order.
 * To add one: copy `en.ts` to `<code>.ts`, translate it (typed as `Messages`, so a missing
 * key fails the type check), then import it and add it here.
 */
import { en } from './en'
import { fr } from './fr'

export const LOCALES = { en, fr }

export type Locale = keyof typeof LOCALES
export type { Messages } from './en'

export const DEFAULT_LOCALE: Locale = 'en'

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && Object.hasOwn(LOCALES, value)
}
