document.addEventListener('DOMContentLoaded', () => {
  // ระบบเปลี่ยนธีมเชื่อมต่อกับเว็บตารางธาตุ
  const themes = [
    { id: 'abyssal',  label: 'ABYSSAL' },
    { id: 'phosphor', label: 'PHOSPHOR' },
    { id: 'amber',    label: 'AMBER CRT' },
    { id: 'titanium', label: 'TITANIUM' }
  ];

  let currentThemeIdx = 0;
  const savedThemeId = localStorage.getItem('seiko_labs_theme');
  if (savedThemeId) {
    const idx = themes.findIndex(t => t.id === savedThemeId);
    if (idx !== -1) currentThemeIdx = idx;
  }

  function applyTheme(idx) {
    const t = themes[idx];
    document.documentElement.setAttribute('data-theme', t.id);
    const themeLabel = document.getElementById('themeLabel');
    if (themeLabel) themeLabel.textContent = t.label;
    localStorage.setItem('seiko_labs_theme', t.id);
  }

  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      currentThemeIdx = (currentThemeIdx + 1) % themes.length;
      applyTheme(currentThemeIdx);
    });
  }
  applyTheme(currentThemeIdx);

  // ระบบกรองหมวดวิชา (All / Chemistry / Physics / Biology)
  const tabs = document.querySelectorAll('.sub-tab');
  const sections = document.querySelectorAll('.discipline-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      sections.forEach(sec => {
        const match = filter === 'all' || sec.dataset.discipline === filter;
        sec.classList.toggle('hidden', !match);
      });
    });
  });
});
