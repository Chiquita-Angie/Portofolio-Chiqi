   // Aktifkan state menu saat scroll
    const links = document.querySelectorAll('.menu a');
    const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
    const onScroll = () => {
      const y = window.scrollY + 120;
      sections.forEach((sec, i) => {
        if (!sec) return;
        const top = sec.offsetTop; const bottom = top + sec.offsetHeight;
        const active = y >= top && y < bottom;
        links[i].classList.toggle('active', active);
      });
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Tahun dinamis
    document.getElementById('year').textContent = new Date().getFullYear();

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
        }
      });
    });

    // Reveal animasi sederhana
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach(ent => {
        if (ent.isIntersecting) {
          ent.target.animate([
            { opacity: 0, transform: 'translateY(8px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ], { duration: 380, easing: 'ease-out' });
          reveal.unobserve(ent.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card, .title, .tag, .avatar').forEach(el => reveal.observe(el));