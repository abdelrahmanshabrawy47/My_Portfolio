/* ============================================================
   PORTFOLIO — main.js
   Abdelrahman Shabrawy
   ============================================================ */


/* ─── 1. NAVBAR: scroll effect + active link ─── */

const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {

    // Frosted-glass effect on scroll
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    // Highlight active nav link based on current section
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });

    navLinks.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active-link');
        }
    });
});

// Add active-link style dynamically
const activeStyle = document.createElement('style');
activeStyle.textContent = `.active-link { color: #6C63FF !important; }`;
document.head.appendChild(activeStyle);


/* ─── 2. SMOOTH SCROLL ─── */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Close mobile navbar if open
        const collapse = document.querySelector('.navbar-collapse');
        if (collapse && collapse.classList.contains('show')) {
            collapse.classList.remove('show');
        }
    });
});


/* ─── 3. BACK TO TOP BUTTON ─── */

// Create the button
const backTopBtn = document.createElement('button');
backTopBtn.id = 'backTop';
backTopBtn.innerHTML = '↑';
backTopBtn.title = 'Back to Top';
document.body.appendChild(backTopBtn);

// Style it
const backTopStyle = document.createElement('style');
backTopStyle.textContent = `
  #backTop {
    position: fixed;
    bottom: 32px;
    right: 28px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #6C63FF;
    color: #fff;
    font-size: 18px;
    font-weight: 700;
    border: none;
    cursor: pointer;
    opacity: 0;
    transform: translateY(20px);
    transition: opacity .3s, transform .3s;
    z-index: 999;
    line-height: 1;
  }
  #backTop.visible {
    opacity: 1;
    transform: translateY(0);
  }
  #backTop:hover { background: #574ed4; }
`;
document.head.appendChild(backTopStyle);

// Show / hide on scroll
window.addEventListener('scroll', () => {
    backTopBtn.classList.toggle('visible', window.scrollY > 400);
});

// Scroll to top on click
backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ─── 4. SKILL BARS — animate when in view ─── */

const bars = document.querySelectorAll('.bar');

const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const targetWidth = bar.style.width;   // e.g. "95%"
            bar.style.width = '0';
            // Small delay so the transition is visible
            requestAnimationFrame(() => {
                setTimeout(() => {
                    bar.style.transition = 'width 1.2s cubic-bezier(.4,0,.2,1)';
                    bar.style.width = targetWidth;
                }, 100);
            });
            barObserver.unobserve(bar);            // only animate once
        }
    });
}, { threshold: 0.3 });

bars.forEach(bar => barObserver.observe(bar));


/* ─── 5. TYPING ANIMATION in hero ─── */

const roles = [
    'Frontend Developer',
    'UI/UX Enthusiast',
    'Clean Code Lover',
    'Responsive Design Expert',
];

const roleEl = document.querySelector('.role');

if (roleEl) {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const current = roles[roleIndex];

        if (!isDeleting) {
            roleEl.textContent = current.slice(0, charIndex + 1);
            charIndex++;
            if (charIndex === current.length) {
                // Pause at full word then start deleting
                isDeleting = true;
                setTimeout(type, 1800);
                return;
            }
        } else {
            roleEl.textContent = current.slice(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(type, isDeleting ? 60 : 100);
    }

    // Add blinking cursor
    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
    .role::after {
      content: '|';
      color: #6C63FF;
      font-weight: 700;
      animation: blink .7s step-end infinite;
      margin-left: 2px;
    }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
  `;
    document.head.appendChild(cursorStyle);

    type();
}


/* ─── 6. CONTACT FORM VALIDATION ─── */

const formFields = document.querySelectorAll('.form-field');
const sendBtn = document.querySelector('.form-panel .btn-accent');

// Inline error style
const errorStyle = document.createElement('style');
errorStyle.textContent = `
  .form-field.error    { border-color: #e53e3e !important; }
  .form-field.success  { border-color: #38a169 !important; }
  .field-error {
    font-size: 12px;
    color: #e53e3e;
    margin-top: 5px;
    display: block;
  }
  .toast {
    position: fixed;
    bottom: 90px;
    right: 28px;
    padding: 14px 22px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 600;
    color: #fff;
    z-index: 1000;
    opacity: 0;
    transform: translateY(16px);
    transition: opacity .35s, transform .35s;
    pointer-events: none;
  }
  .toast.show   { opacity: 1; transform: translateY(0); }
  .toast.ok     { background: #38a169; }
  .toast.fail   { background: #e53e3e; }
`;
document.head.appendChild(errorStyle);

function showError(field, msg) {
    field.classList.add('error');
    field.classList.remove('success');
    let err = field.nextElementSibling;
    if (!err || !err.classList.contains('field-error')) {
        err = document.createElement('span');
        err.className = 'field-error';
        field.after(err);
    }
    err.textContent = msg;
}

function clearError(field) {
    field.classList.remove('error');
    field.classList.add('success');
    const err = field.nextElementSibling;
    if (err && err.classList.contains('field-error')) err.remove();
}

// Live validation on blur
formFields.forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
        if (field.classList.contains('error')) validateField(field);
    });
});

function validateField(field) {
    const val = field.value.trim();

    if (!val) {
        showError(field, 'This field is required.');
        return false;
    }

    if (field.type === 'email') {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(val)) {
            showError(field, 'Please enter a valid email address.');
            return false;
        }
    }

    if (field.tagName === 'TEXTAREA' && val.length < 20) {
        showError(field, 'Message must be at least 20 characters.');
        return false;
    }

    clearError(field);
    return true;
}

function showToast(msg, type) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = msg;
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
        setTimeout(() => toast.classList.add('show'), 10);
    });
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

if (sendBtn) {
    sendBtn.addEventListener('click', e => {
        e.preventDefault();
        let valid = true;
        formFields.forEach(field => {
            if (!validateField(field)) valid = false;
        });

        if (valid) {
            showToast('✓ Message sent successfully!', 'ok');
            formFields.forEach(field => {
                field.value = '';
                field.classList.remove('success');
            });
        } else {
            showToast('Please fix the errors above.', 'fail');
        }
    });
}


/* ─── 7. DARK / LIGHT MODE TOGGLE ─── */

// Create toggle button
const themeBtn = document.createElement('button');
themeBtn.id = 'themeToggle';
themeBtn.title = 'Toggle theme';
themeBtn.innerHTML = '☀️';
document.body.appendChild(themeBtn);

const themeStyle = document.createElement('style');
themeStyle.textContent = `
  #themeToggle {
    position: fixed;
    bottom: 32px;
    left: 28px;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #13161F;
    border: 1px solid rgba(255,255,255,0.1);
    font-size: 18px;
    cursor: pointer;
    z-index: 999;
    transition: background .3s, transform .3s;
    line-height: 1;
  }
  #themeToggle:hover { transform: scale(1.1); }
 
  /* Light mode overrides */
  body.light {
    background: #F5F6FA;
    color: #1a1b2e;
  }
  body.light .navbar,
  body.light .navbar.scrolled { background: rgba(245,246,250,0.95); }
  body.light .navbar-brand,
  body.light h1, body.light h2, body.light h3,
  body.light h4, body.light h5, body.light h6 { color: #1a1b2e; }
  body.light .nav-link  { color: #555 !important; }
  body.light .muted     { color: #666; }
  body.light .bg-card   { background: #ECEEF5; }
  body.light .skill-card,
  body.light .proj-card,
  body.light .info-panel,
  body.light .form-panel { background: #fff; border-color: rgba(0,0,0,0.1); color: #1a1b2e; }
  body.light .form-field { background: #F5F6FA; color: #1a1b2e; border-color: rgba(0,0,0,0.12); }
  body.light .form-field::placeholder { color: rgba(0,0,0,0.3); }
  body.light .info-item p { color: #1a1b2e; }
  body.light footer      { background: #E8EAF2; }
  body.light #themeToggle { background: #fff; border-color: rgba(0,0,0,0.15); }
  body.light #backTop     { background: #6C63FF; }
  body.light .proj-body p,
  body.light .footer-links li a,
  body.light .social-link { color: #555; }
`;
document.head.appendChild(themeStyle);

// Load saved preference
const saved = localStorage.getItem('theme');
if (saved === 'light') {
    document.body.classList.add('light');
    themeBtn.innerHTML = '🌙';
}

themeBtn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light');
    themeBtn.innerHTML = isLight ? '🌙' : '☀️';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});


/* ─── 8. SECTION FADE-IN on scroll ─── */

const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
  .fade-in {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity .6s ease, transform .6s ease;
  }
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(fadeStyle);

// Add class to all direct children of sections
document.querySelectorAll('section .row, section .section-head, section .text-center').forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = (i % 3) * 0.1 + 's';
});

const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));