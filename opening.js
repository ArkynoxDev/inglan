// ===== REVEAL ANIMATION (LOOP) =====
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    entry.target.classList.toggle('show', entry.isIntersecting);
  });
}, { threshold: 0.3 });

reveals.forEach(el => observer.observe(el));

// ===== PROGRESS BAR =====
window.addEventListener('scroll', () => {
  const s = document.documentElement.scrollTop;
  const h =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  document.getElementById('progress').style.width =
    (s / h) * 100 + '%';
});

// ===== LANGUAGE TOGGLE =====
let currentLang = 'en';

function switchLang(lang) {
  currentLang = lang;
  document.querySelectorAll('[data-en]').forEach(el => {
    el.innerHTML = el.dataset[lang];
  });

  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-id').classList.toggle('active', lang === 'id');
}

document.getElementById('btn-en').onclick = () => switchLang('en');
document.getElementById('btn-id').onclick = () => switchLang('id');
switchLang('en');

// ===== ICE BREAKING SIMULATION =====
const result = document.getElementById('simulation-result');

document.querySelectorAll('.choice').forEach(btn => {
  btn.addEventListener('click', () => {
    const responses = {
      mute: {
        en: 'You control your feed. The problem ends without conflict.',
        id: 'Kamu mengontrol feed-mu sendiri. Masalah selesai tanpa konflik.'
      },
      skip: {
        en: 'You move on peacefully without judging others.',
        id: 'Kamu lanjut tanpa menghakimi orang lain.'
      },
      judge: {
        en: 'Nothing changes. Negativity only increases.',
        id: 'Tidak ada yang berubah. Negativitas justru bertambah.'
      }
    };

    result.textContent = responses[btn.dataset.action][currentLang];
  });
});
