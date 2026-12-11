// Interactive Wellora theme showcase + live animated wellness ring demo
(() => {
  // 1. Theme Showcase Switcher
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

  // 2. Live Wellness Ring Demo (Steps, Hydration, Fasting)
  const ringCircle = document.getElementById('live-ring-circle');
  const ringValue = document.getElementById('live-ring-value');
  const ringSub = document.getElementById('live-ring-sub');
  const demoBtns = document.querySelectorAll('[data-ring-mode]');
  const circumference = 2 * Math.PI * 76; // r=76

  const ringModes = {
    steps: { pct: 0.84, value: '8,420', sub: 'Steps · 84% of 10k goal', color: '#C5F36A' },
    water: { pct: 0.75, value: '1,875 ml', sub: 'Hydration · 75% of 2.5L', color: '#38BDF8' },
    fasting: { pct: 0.68, value: '11h 02m', sub: '16:8 Fasting · Fat Burn Zone', color: '#F59E0B' },
  };

  function setRing(key) {
    const m = ringModes[key];
    if (!m || !ringCircle) return;
    ringCircle.style.strokeDasharray = `${circumference}`;
    ringCircle.style.strokeDashoffset = `${circumference * (1 - m.pct)}`;
    ringCircle.style.stroke = m.color;
    if (ringValue) ringValue.textContent = m.value;
    if (ringSub) ringSub.textContent = m.sub;
  }

  demoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      demoBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      setRing(btn.getAttribute('data-ring-mode'));
    });
  });

  setRing('steps');
})();
