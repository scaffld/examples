/** Fired when a visitor picks a service elsewhere on the page; the contact form preselects it. */
export const SERVICE_SELECT_EVENT = 'site:select-service'

export const selectService = (serviceTitle) =>
  window.dispatchEvent(new CustomEvent(SERVICE_SELECT_EVENT, { detail: serviceTitle }))
