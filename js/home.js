// Interactive Wellora theme showcase switcher using actual app previews
(() => {
  const themes = {
    volt: {
      badge: 'Volt Dark',
      title: 'Signature Volt-Lime Dark',
      desc: 'High-contrast OLED-friendly dark wellness canvas with luminous #C5F36A activity rings and domain-coded cards.',
      img: 'images/preview_volt.png',
    },
    morning: {
      badge: 'Morning Serenity',
      title: 'Morning Serenity Theme',
      desc: 'Warm sunrise-inspired wellness palette designed for calm morning hydration, steps, and mindfulness check-ins.',
      img: 'images/preview_morning.png',
    },
    nature: {
      badge: 'Nature Escape',
      title: 'Nature Escape Theme',
      desc: 'Forest-inspired organic tones for outdoor walks, intermittent fasting windows, and ambient focus sessions.',
      img: 'images/preview_nature.png',
    },
  };

  const btns = document.querySelectorAll('[data-wellora-theme]');
  const badge = document.getElementById('wellora-theme-badge');
  const title = document.getElementById('wellora-theme-title');
  const desc = document.getElementById('wellora-theme-desc');
  const img = document.getElementById('wellora-theme-img');

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const data = themes[btn.getAttribute('data-wellora-theme')];
      if (!data) return;
      if (badge) badge.textContent = data.badge;
      if (title) title.textContent = data.title;
      if (desc) desc.textContent = data.desc;
      if (img) img.setAttribute('src', data.img);
    });
  });
})();
