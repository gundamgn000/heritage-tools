(() => {
  const root = document.documentElement;
  const storageKey = 'heritage-tools-theme';
  const themes = [{ id: 'default', label: '銅橘' }, { id: 'steel', label: '鋼藍' }];
  const switcher = document.createElement('div');
  switcher.className = 'theme-switcher';
  switcher.setAttribute('aria-label', '色系切換');
  function setTheme(theme, save = true) {
    const selectedTheme = theme === 'steel' ? 'steel' : 'default';
    if (selectedTheme === 'steel') root.dataset.theme = 'steel';
    else root.removeAttribute('data-theme');
    if (save) localStorage.setItem(storageKey, selectedTheme);
    switcher.querySelectorAll('button').forEach((button) => {
      const isActive = button.dataset.theme === selectedTheme;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
  }
  themes.forEach((theme) => {
    const button = document.createElement('button');
    button.type = 'button'; button.dataset.theme = theme.id; button.textContent = theme.label;
    button.addEventListener('click', () => setTheme(theme.id)); switcher.appendChild(button);
  });
  const savedTheme = localStorage.getItem(storageKey) || 'default';
  setTheme(savedTheme, false);
  document.addEventListener('DOMContentLoaded', () => { document.body.appendChild(switcher); setTheme(savedTheme, false); });
})();
