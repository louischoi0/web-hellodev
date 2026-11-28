// Company details that are the same in every language. Names, descriptions and the address
// are translated, so they live in src/i18n/<locale>.ts under `site`.
export const site = {
  // Production origin, no trailing slash (e.g. 'https://example.kr').
  // Canonical links, hreflang, og:url and sitemap.xml are emitted only when this is set.
  url: 'https://ukjin.dev',
  // Business registration number shown in the footer.
  registration: '666-53-00669',
};

// hrefs are for the default locale; pass them through localePath() when rendering.
export const nav = [
  { id: 'services', label: 'Services', href: '/services/' },
  { id: 'kdbs', label: 'KDBS', href: '/kdbs/' },
  { id: 'learn', label: 'Learn', href: '/all-about-database/' },
  { id: 'tools', label: 'Tools', href: '/tools/' },
  { id: 'projects', label: 'Projects', href: '/projects/' },
  { id: 'about', label: 'About', href: '/about/' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
] as const;
