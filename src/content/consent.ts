/* The consent strip's words (components/ConsentBanner) and the footer's way back to it. Allow and Decline carry equal
   weight, as the ICO asks. The privacy notice's #analytics section says the rest. */
export const consentCopy = {
  label: 'Cookie choice',
  text: 'Can we count your visit? Google Analytics shows us which pages help, and loads only if you allow it. idpixel helps us see who visits, and runs unless you decline.',
  allow: 'Allow',
  decline: 'Decline',
  more: { label: 'How we use it', to: '/privacy#analytics' },
  settings: 'Cookie settings',
}
