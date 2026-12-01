const SUN_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`;
const MOON_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`;

// --- Theme Management (Light / Dark) ---
export function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (!themeToggleBtn) return;

    function updateToggleIcon(btn, theme) {
        btn.innerHTML = theme === 'dark' ? SUN_ICON : MOON_ICON;
        const label = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
        btn.setAttribute('title', label);
        btn.setAttribute('aria-label', label);
    }

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';

    // Remove existing listener to avoid duplicates if re-init
    const activeBtn = themeToggleBtn.cloneNode(true);
    themeToggleBtn.parentNode.replaceChild(activeBtn, themeToggleBtn);
    updateToggleIcon(activeBtn, currentTheme);

    activeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        updateToggleIcon(activeBtn, next);
    });

    // Respect live OS theme changes when user hasn't set a manual override
    const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    if (colorSchemeQuery && typeof colorSchemeQuery.addEventListener === 'function') {
        colorSchemeQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                const next = e.matches ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', next);
                updateToggleIcon(activeBtn, next);
            }
        });
    }
}

// --- Reading Progress Bar ---
export function initProgressBar() {
    const progressBar = document.getElementById('reading-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScroll > 0) {
            const scrolled = (window.scrollY / totalScroll) * 100;
            progressBar.style.width = `${Math.min(scrolled, 100)}%`;
        }
    }, { passive: true });
}

// --- Navbar Active Link Highlighting (IntersectionObserver) ---
export function initScrollSpy() {
    const navSections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    if (!navSections.length || !navLinks.length) return;

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    });

    navSections.forEach(section => navObserver.observe(section));
}

// --- Copy Email & Toast Notification ---
export function initEmailCopy() {
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('toast');
    let toastTimeout = null;

    function showToast(message) {
        if (!toast) return;
        toast.innerText = message;
        toast.classList.add('show');
        if (toastTimeout) clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2500);
    }

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            navigator.clipboard.writeText('monowarhusainomi@gmail.com').then(() => {
                showToast('Email copied to clipboard');
            }).catch(() => {
                showToast('Failed to copy email');
            });
        });
    }
}

// --- Interactive Project Filtering ---
export function initProjectFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectTiers = document.querySelectorAll('.project-tier');
    if (!filterTabs.length || !projectTiers.length) return;

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            const filter = tab.getAttribute('data-filter');

            projectTiers.forEach(tier => {
                const tierType = tier.getAttribute('data-type');
                if (filter === 'all' || tierType === filter) {
                    tier.style.display = 'block';
                } else {
                    tier.style.display = 'none';
                }
            });
        });
    });
}

// --- Expandable Architecture Details ---
export function initExpandToggles() {
    const expandToggles = document.querySelectorAll('.expand-toggle');

    expandToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const targetId = toggle.getAttribute('data-target');
            const drawer = document.getElementById(targetId);
            if (!drawer) return;
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';

            if (isExpanded) {
                drawer.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                const icon = toggle.querySelector('.toggle-icon');
                if (icon) icon.innerText = '▾';
            } else {
                drawer.classList.add('open');
                toggle.setAttribute('aria-expanded', 'true');
                const icon = toggle.querySelector('.toggle-icon');
                if (icon) icon.innerText = '▴';
            }
        });
    });
}
