import enMessages from '@/messages/en.json';
import elMessages from '@/messages/el.json';

export type Locale = 'en' | 'el';

type Messages = typeof enMessages;
type Namespace = keyof Messages;

/**
 * Central content function — returns the content for a given locale and namespace.
 * This is the single source of truth for all website text.
 *
 * @param locale - 'en' or 'el'
 * @param namespace - the top-level key in the messages JSON (e.g. 'hero', 'services')
 */
export function getContent<T extends Namespace>(
  locale: string,
  namespace: T
): Messages[T] {
  const messages = locale === 'el' ? elMessages : enMessages;
  return messages[namespace] as Messages[T];
}

/**
 * Returns all messages for a given locale — useful for NextIntlClientProvider.
 */
export function getAllMessages(locale: string) {
  return locale === 'el' ? elMessages : enMessages;
}
