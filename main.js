// ---------- Mobile menu ----------
const toggle = document.getElementById('menu_toggle');
const menu = document.getElementById('menu');
function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// ---------- Highlight the menu link of the section on screen ----------
const links = [...menu.querySelectorAll('a[href^="#"]')];
const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
        }
    });
}, { rootMargin: '-45% 0px -50% 0px' });
links.forEach(l => {
    const target = document.querySelector(l.getAttribute('href'));
    if (target) navObserver.observe(target);
});

// ---------- Fade panels in on scroll ----------
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('shown');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---------- Starfield ----------
(function starfield() {
    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    let w, h;

    function resize() {
        const dpr = window.devicePixelRatio || 1;
        w = canvas.width = window.innerWidth * dpr;
        h = canvas.height = window.innerHeight * dpr;
        const count = Math.round((window.innerWidth * window.innerHeight) / 4000);
        stars = Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: (Math.random() * 1.2 + 0.2) * dpr,
            speed: (Math.random() * 0.15 + 0.02) * dpr,
            phase: Math.random() * Math.PI * 2
        }));
    }

    function draw(t) {
        ctx.clearRect(0, 0, w, h);
        for (const s of stars) {
            ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t / 900 + s.phase);
            ctx.fillStyle = s.r > 1.1 ? '#bfe9ff' : '#ffffff';
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
            if (!reduceMotion) {
                s.x -= s.speed;
                if (s.x < 0) s.x = w;
            }
        }
        if (!reduceMotion) requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => { resize(); if (reduceMotion) draw(0); });
    resize();
    requestAnimationFrame(draw);
})();
