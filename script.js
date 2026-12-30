(function () {
  const welcome = document.getElementById('welcome-screen');
  const enterBtn = document.getElementById('enter-btn');
  const audio = document.getElementById('welcome-audio');

  function hideWelcome() {
    if (!welcome) return;

    // Play the welcome audio
    if (audio) {
      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked – user already clicked so it should work,
          // but just in case we ignore the error.
        });
      }
    }

    welcome.classList.add('hidden');
    document.body.style.overflow = '';

    // Trigger reveals
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el, i) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
          setTimeout(() => el.classList.add('visible'), i * 70);
        }
      });
    }, 250);
  }

  if (enterBtn) {
    enterBtn.addEventListener('click', hideWelcome);
  }

  // Mobile nav
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // Year
  const yearEl = document.querySelector('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach((el) => observer.observe(el));

  // Smooth scroll for hash links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const offset = 110;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });
})();
