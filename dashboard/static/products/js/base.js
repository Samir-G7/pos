  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const title = document.getElementById('viewTitle');

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      toggle.textContent = 'Light Mode';
    } else {
      root.removeAttribute('data-theme');
      toggle.textContent = 'Dark Mode';
    }
  }

  toggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  });

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      title.textContent = btn.dataset.view + ' Content';
    });
  });