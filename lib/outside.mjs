/* Every place outside the site that a Swalook link leads to. Links on the site use the short path (swalook.in/login)
   and next.config.mjs sends the visitor on, so a new address is changed here once. */
export const OUTSIDE = {
  // The CRM web app: its root opens /auth/login.
  '/login': 'https://v2.swalookcrm.in/',
  '/auth/login': 'https://v2.swalookcrm.in/',
  '/facebook': 'https://www.facebook.com/people/SwaLook/100082780576167/',
  '/youtube': 'https://www.youtube.com/channel/UCQj9_wk87-iDb9h9TdxjHYg',
  '/linkedin': 'https://www.linkedin.com/company/swalook/',
  '/instagram': 'https://www.instagram.com/swalook_official/',
};
