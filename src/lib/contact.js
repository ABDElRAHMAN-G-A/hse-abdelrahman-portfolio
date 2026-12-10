import { profile } from '../data/profile'

/** WhatsApp chat link with a pre-filled message. */
export function whatsappHref(message = '') {
  const number = (profile.contact.whatsapp || '').replace(/\D/g, '')
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${number}${text}`
}

/** mailto: link with optional subject and body. */
export function mailtoHref({ subject = '', body = '' } = {}) {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  const query = params.toString().replace(/\+/g, '%20')
  return `mailto:${profile.contact.email}${query ? `?${query}` : ''}`
}
