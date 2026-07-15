/** Smoothly scrolls to a section by id, accounting for the sticky navbar height. */
export function scrollToSection(id) {
  const el = document.getElementById(id.replace('#', ''));
  if (!el) return;
  const navbarHeight = 76;
  const top = el.getBoundingClientRect().top + window.scrollY - navbarHeight;
  window.scrollTo({ top, behavior: 'smooth' });
}

/** Basic email format check for the contact form. */
export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
