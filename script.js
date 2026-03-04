// ハンバーガーメニュー
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// ナビリンクをクリックしたらメニューを閉じる
document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ヘッダースクロール効果
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > 50) {
    header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
  } else {
    header.style.boxShadow = '0 1px 10px rgba(0,0,0,0.06)';
  }
  lastScroll = currentScroll;
});

// フォーム送信時のフィードバック
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', function(e) {
    const btn = form.querySelector('.btn-submit');
    btn.textContent = '送信中...';
    btn.disabled = true;
  });
}

// スムーズスクロール（Safari対応）
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
