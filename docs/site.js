(() => {
  const root = document.documentElement;
  const storageKey = 'crank-portfolio-theme';

  function savedTheme() {
    try {
      const value = localStorage.getItem(storageKey);
      if (value === 'dark' || value === 'light') return value;
    } catch {
      // Storage can be disabled. The current page still supports a theme choice.
    }
    return 'system';
  }

  function applyTheme(value) {
    root.style.colorScheme = value === 'system' ? 'light dark' : value;
  }

  // Apply the saved appearance before the browser paints the first frame.
  applyTheme(savedTheme());

  document.addEventListener('DOMContentLoaded', () => {
    const selector = document.querySelector('#theme');
    function syncTheme() {
      selector.value = savedTheme();
      applyTheme(selector.value);
    }
    syncTheme();
    selector.closest('label').hidden = false;
    selector.addEventListener('change', () => {
      applyTheme(selector.value);
      try {
        if (selector.value === 'system') localStorage.removeItem(storageKey);
        else localStorage.setItem(storageKey, selector.value);
      } catch {
        // Keep the chosen appearance for this visit.
      }
    });
    window.addEventListener('storage', event => {
      if (event.key === storageKey || event.key === null) syncTheme();
    });
    window.addEventListener('pageshow', event => {
      if (event.persisted) syncTheme();
    });

    const printButton = document.querySelector('#print');
    if (printButton) {
      printButton.hidden = false;
      printButton.addEventListener('click', () => window.print());
    }
  });
})();
