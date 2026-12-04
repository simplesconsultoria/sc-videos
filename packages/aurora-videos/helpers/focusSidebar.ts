const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'a[href]',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Move keyboard focus into Aurora's block settings sidebar (`#sidebar`).
 *
 * Aurora's `<Sidebar>` expands automatically on desktop and mobile whenever any
 * element inside `#sidebar` receives focus (`onFocus`), so focusing the first
 * control inside `#sidebar form` (or `#sidebar` itself as a fallback) both opens
 * the control panel and lands focus on the first block setting.
 */
export function focusBlockSettingsSidebar(): boolean {
  if (typeof document === 'undefined') return false;
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return false;

  const target =
    sidebar.querySelector<HTMLElement>(`form ${FOCUSABLE_SELECTOR}`) ??
    sidebar.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);

  if (target) {
    target.focus();
    return true;
  }

  if (!sidebar.hasAttribute('tabindex')) {
    sidebar.setAttribute('tabindex', '-1');
  }
  sidebar.focus();
  return true;
}
