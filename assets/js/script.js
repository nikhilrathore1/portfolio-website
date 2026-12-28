'use strict';

const root = document.documentElement;
const theme = document.querySelector('#themeToggle');
function refreshTheme() {
    const light = root.dataset.theme === 'light';
    theme.querySelector('use').setAttribute('href', light ? '#moon' : '#sun');
    theme.setAttribute('aria-label', light ? 'Use dark theme' : 'Use light theme');
    document.querySelector('meta[name="theme-color"]').content = light ? '#f8f8ff' : '#0b0b12';
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function changeTheme() {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    refreshTheme();
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
}
let switching = false;
theme.addEventListener('click', async () => {
    if (switching) return;
    if (reduced.matches || !document.startViewTransition ||
        !CSS.supports('selector(::view-transition-new(root))')) {
        changeTheme();
        return;
    }
    const box = theme.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty('--origin', x + 'px ' + y + 'px');
    root.style.setProperty('--radius', Math.ceil(radius) + 'px');
    switching = true;
    root.classList.add('switching');
    try {
        await document.startViewTransition(changeTheme).finished;
    } finally {
        root.classList.remove('switching');
        switching = false;
    }
});
refreshTheme();

// Animate once on entry. Content stays visible even without observer support.
if ('IntersectionObserver' in window && !reduced.matches) {
    const reveal = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            reveal.unobserve(entry.target);
            if (!reduced.matches && entry.boundingClientRect.top > 0) {
                entry.target.classList.add('arrive');
            }
        }
    });
    document.querySelectorAll('.project, .about > div, .contact > *, .detail-card, .credential-list article').forEach(el => reveal.observe(el));
}

const menu = document.querySelector('#navMenu');
const toggle = document.querySelector('#mobileMenuToggle');
function openMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
}
toggle.addEventListener('click', () => openMenu(!menu.classList.contains('open')));
document.addEventListener('click', e => {
    if (!toggle.contains(e.target)) openMenu(false);
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
        openMenu(false);
        toggle.focus();
    }
});
document.addEventListener('focusin', e => {
    if (!e.target.closest('header')) openMenu(false);
});
const links = [...menu.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));
function highlightSection() {
    const threshold = Math.max(100, innerHeight * .32);
    const last = window.scrollY + innerHeight >= root.scrollHeight - 2;
    let active = 0;
    sections.forEach((section, index) => {
        if (last || section.getBoundingClientRect().top <= threshold) active = index;
    });
    links.forEach((link, index) => {
        if (index === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}
window.addEventListener('resize', () => {
    if (innerWidth > 820) openMenu(false);
    highlightSection();
});
window.addEventListener('scroll', highlightSection, { passive: true });
highlightSection();
document.querySelector('#year').textContent = new Date().getFullYear();

// The register uses fictional entries only and never writes student data to a server.
const students = [...document.querySelectorAll('.sample input')];
const count = document.querySelector('#count');
count.setAttribute('aria-live', 'polite');
function updateCount() {
    const total = students.filter(input => input.checked).length;
    count.textContent = total + ' / ' + students.length;
    document.querySelector('meter').value = total;
}
students.forEach(input => input.addEventListener('change', updateCount));
updateCount();
const exportButton = document.querySelector('#export');
exportButton.hidden = false;
exportButton.addEventListener('click', () => {
    const rows = students.map(input => input.parentElement.textContent.trim() + ',' + (input.checked ? 'Present' : 'Absent'));
    const file = new Blob([['Name,Attendance', ...rows].join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.download = 'sample-attendance.csv';
    link.href = URL.createObjectURL(file);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
});

// Keep the HTML form as a native Netlify fallback when JavaScript is unavailable.
const form = document.querySelector('#contactForm');
const submit = form.querySelector('button[type="submit"]');
const statusText = submit.querySelector('span');
const feedback = document.querySelector('#feedback');
const message = form.elements.namedItem('message');
message.addEventListener('input', () => message.setCustomValidity(''));
form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    if (!message.value.trim()) {
        message.setCustomValidity('Please write a message.');
        message.reportValidity();
        return;
    }
    const body = new URLSearchParams(new FormData(form));
    body.set('form-name', form.getAttribute('name'));
    if (body.get('bot-field')) return;
    for (const key of ['name', 'email', 'message']) body.set(key, body.get(key).trim());
    feedback.hidden = true;
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    statusText.textContent = 'Sending…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
        const response = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: body.toString(),
            signal: controller.signal
        });
        if (!response.ok) throw new Error('Submission was not accepted');
        form.reset();
        window.location.assign(form.action);
    } catch {
        feedback.hidden = false;
    } finally {
        clearTimeout(timeout);
        form.removeAttribute('aria-busy');
        submit.disabled = false;
        statusText.textContent = 'Send message';
    }
});

const portrait = document.querySelector('.portrait');
const tiltEnabled = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
if (portrait) {
    portrait.addEventListener('pointermove', event => {
        if (!tiltEnabled.matches || event.pointerType === 'touch') return;
        const bounds = portrait.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        portrait.style.setProperty('--pitch', (0.5 - y) * 8 + 'deg');
        portrait.style.setProperty('--yaw', (x - 0.5) * 10 + 'deg');
        portrait.style.setProperty('--px', x * 100 + '%');
        portrait.style.setProperty('--py', y * 100 + '%');
    });
    const resetTilt = () => {
        for (const key of ['--pitch', '--yaw', '--px', '--py']) portrait.style.removeProperty(key);
    };
    portrait.addEventListener('pointerleave', resetTilt);
    portrait.addEventListener('pointercancel', resetTilt);
    tiltEnabled.addEventListener('change', resetTilt);
}
