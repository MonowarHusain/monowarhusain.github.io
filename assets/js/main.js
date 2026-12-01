import { initContactForm } from './contact.js';

const SUN_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`;
const MOON_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`;

let toastTimeout = null;

function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerText = message;
    toast.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

function copyEmailToClipboard() {
    navigator.clipboard.writeText('monowarhusainomi@gmail.com').then(() => {
        showToast('Email copied to clipboard');
    }).catch(() => {
        showToast('Failed to copy email');
    });
}

// --- Theme Management (Light / Dark) ---
export function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    if (!themeToggleBtn) return null;

    function updateToggleIcon(btn, theme) {
        btn.innerHTML = theme === 'dark' ? SUN_ICON : MOON_ICON;
        const label = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
        btn.setAttribute('title', label);
        btn.setAttribute('aria-label', label);
    }

    function applyTheme(next, persist = true) {
        document.documentElement.setAttribute('data-theme', next);
        if (persist) localStorage.setItem('theme', next);
        updateToggleIcon(themeToggleBtn, next);
    }

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    updateToggleIcon(themeToggleBtn, currentTheme);

    themeToggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });

    // Respect live OS theme changes when user hasn't set a manual override
    const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    if (colorSchemeQuery && typeof colorSchemeQuery.addEventListener === 'function') {
        colorSchemeQuery.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                applyTheme(e.matches ? 'dark' : 'light', false);
            }
        });
    }

    return () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
    };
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
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', copyEmailToClipboard);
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

// --- Native macOS Cmd+K Spotlight Command Palette ---
export function initCommandPalette(toggleTheme) {
    const overlay = document.getElementById('cmdk-overlay');
    const input = document.getElementById('cmdk-input');
    const resultsContainer = document.getElementById('cmdk-results');
    const triggers = [
        document.getElementById('cmdk-trigger'),
        document.getElementById('footer-cmdk-trigger')
    ].filter(Boolean);

    if (!overlay || !input || !resultsContainer) return;

    const COMMANDS = [
        // Navigation
        { group: 'Navigation', title: 'Jump to Projects & Systems', hint: '#projects', keywords: 'work portfolio apps systems', action: () => scrollToSection('#projects') },
        { group: 'Navigation', title: 'Jump to Native Apps (macOS & Android)', hint: 'Apps Tier', keywords: 'macos android kotlin cse489 cleankeys macstats agui monitor bashacare vangtichai', action: () => jumpToAppsTier('#apps-tier') },
        { group: 'Navigation', title: 'Jump to Education', hint: '#education', keywords: 'bracu university degree coursework', action: () => scrollToSection('#education') },
        { group: 'Navigation', title: 'Jump to Research & Skills', hint: '#skills', keywords: 'domains languages frameworks stack', action: () => scrollToSection('#skills') },
        { group: 'Navigation', title: 'Jump to Leadership & Experience', hint: '#service', keywords: 'buhc microsoft iaac service', action: () => scrollToSection('#service') },
        { group: 'Navigation', title: 'Jump to Certifications & Honors', hint: '#certifications', keywords: 'hackerrank awards honors', action: () => scrollToSection('#certifications') },
        { group: 'Navigation', title: 'Jump to Correspondence', hint: '#contact', keywords: 'message email contact form', action: () => scrollToSection('#contact') },

        // Quick Actions
        { group: 'Quick Actions', title: 'Copy Email Address', hint: 'monowarhusainomi@gmail.com', keywords: 'clipboard mail contact', action: () => copyEmailToClipboard() },
        { group: 'Quick Actions', title: 'Toggle Light / Dark Theme', hint: 'Appearance', keywords: 'mode dark light theme', action: () => { if (toggleTheme) toggleTheme(); } },

        // Native Apps & Deployments
        { group: 'Native Apps', title: 'Clean Keys — GitHub Page', hint: 'monowarhusain.github.io/CleanKeys ↗', keywords: 'macos swift keyboard lock utility clean', action: () => openExternal('https://monowarhusain.github.io/CleanKeys/') },
        { group: 'Native Apps', title: 'Clean Keys — Source Repo', hint: 'github.com/MonowarHusain/CleanKeys ↗', keywords: 'macos swift keyboard lock source', action: () => openExternal('https://github.com/MonowarHusain/CleanKeys') },
        { group: 'Native Apps', title: 'Mac Stats — GitHub Page', hint: 'monowarhusain.github.io/mac-stats ↗', keywords: 'macos telemetry system monitor stats cpu gpu', action: () => openExternal('https://monowarhusain.github.io/mac-stats/') },
        { group: 'Native Apps', title: 'Mac Stats — Source Repo', hint: 'github.com/MonowarHusain/mac-stats ↗', keywords: 'macos python telemetry source', action: () => openExternal('https://github.com/MonowarHusain/mac-stats') },
        { group: 'Native Apps', title: 'AGUI Monitor — GitHub Page', hint: 'monowarhusain.github.io/agy-monitor ↗', keywords: 'macos agy antigravity telemetry monitor', action: () => openExternal('https://monowarhusain.github.io/agy-monitor/') },
        { group: 'Native Apps', title: 'AGUI Monitor — Source Repo', hint: 'github.com/MonowarHusain/agy-monitor ↗', keywords: 'macos agy monitor source python pyobjc', action: () => openExternal('https://github.com/MonowarHusain/agy-monitor') },
        { group: 'Native Apps', title: 'Open BashaCare (GitHub)', hint: 'Android · Kotlin ↗', keywords: 'cse489 firebase maintenance apartment', action: () => openExternal('https://github.com/MonowarHusain/BashaCare') },
        { group: 'Native Apps', title: 'Open VangtiChai (GitHub)', hint: 'Android · Kotlin ↗', keywords: 'cse489 taka denomination media3 exoplayer', action: () => openExternal('https://github.com/MonowarHusain/CSE489Assignment2') },
        { group: 'Native Apps', title: 'Open BiggerNumberGame (GitHub)', hint: 'Android · Kotlin ↗', keywords: 'cse489 android game', action: () => openExternal('https://github.com/MonowarHusain/BiggerNumberGame') },

        // Live Deployments & Profiles
        { group: 'Live Deployments & Profiles', title: 'Open MonoRx', hint: 'rx.mono.bro.bd ↗', keywords: 'his hospital flagship medex', action: () => openExternal('https://rx.mono.bro.bd') },
        { group: 'Live Deployments & Profiles', title: 'Open GoMono', hint: 'go.mono.bro.bd ↗', keywords: 'url shortener qr csv', action: () => openExternal('https://go.mono.bro.bd/') },
        { group: 'Live Deployments & Profiles', title: 'Open MonoBond', hint: 'bond.mono.bro.bd ↗', keywords: 'prize bond vault financial', action: () => openExternal('https://bond.mono.bro.bd/') },
        { group: 'Live Deployments & Profiles', title: 'Open CGPACalc.pro', hint: 'cgpacalc.pro.bd ↗', keywords: 'transcript pdf bracu gpa', action: () => openExternal('https://cgpacalc.pro.bd') },
        { group: 'Live Deployments & Profiles', title: 'Open Meal Distribution System', hint: 'meal-distribution.vercel.app ↗', keywords: 'catering neon postgresql coursework', action: () => openExternal('https://meal-distribution.vercel.app/') },
        { group: 'Live Deployments & Profiles', title: 'Open Medical SOS', hint: 'medical-sos-one.vercel.app ↗', keywords: 'emergency telemedicine prisma coursework', action: () => openExternal('https://medical-sos-one.vercel.app/') },
        { group: 'Live Deployments & Profiles', title: 'Open Tank-Battle-3D (GitHub)', hint: 'github.com ↗', keywords: 'opengl python graphics coursework', action: () => openExternal('https://github.com/MonowarHusain/Tank-Battle-3D') },
        { group: 'Live Deployments & Profiles', title: 'Open GitHub Profile', hint: '@MonowarHusain ↗', keywords: 'code repositories', action: () => openExternal('https://github.com/MonowarHusain') },
        { group: 'Live Deployments & Profiles', title: 'Open LinkedIn Profile', hint: 'linkedin.com ↗', keywords: 'career network', action: () => openExternal('https://www.linkedin.com/in/monowarhusain') },
        { group: 'Live Deployments & Profiles', title: 'Open iMono Blog', hint: 'iMono-blog ↗', keywords: 'writing articles posts', action: () => openExternal('https://monowarhusain.github.io/iMono-blog/') }
    ];

    let filtered = COMMANDS;
    let selectedIndex = 0;
    let lastFocusedEl = null;

    function scrollToSection(selector) {
        const target = document.querySelector(selector);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    }

    function jumpToAppsTier(selector) {
        const appsTab = document.querySelector('.filter-tab[data-filter="apps"]');
        const allTab = document.querySelector('.filter-tab[data-filter="all"]');
        const appsTier = document.getElementById('apps-tier');
        if (appsTier && appsTier.style.display === 'none') {
            if (appsTab) appsTab.click();
            else if (allTab) allTab.click();
        }
        scrollToSection(selector);
    }

    function openExternal(url) {
        window.open(url, '_blank', 'noopener,noreferrer');
    }

    function fuzzyMatch(query, cmd) {
        if (!query) return true;
        const haystack = `${cmd.title} ${cmd.group} ${cmd.hint} ${cmd.keywords}`.toLowerCase();
        const tokens = query.toLowerCase().trim().split(/\s+/);
        return tokens.every(token => haystack.includes(token));
    }

    function renderList() {
        const q = input.value;
        filtered = COMMANDS.filter(cmd => fuzzyMatch(q, cmd));
        if (selectedIndex >= filtered.length) selectedIndex = 0;

        if (!filtered.length) {
            resultsContainer.innerHTML = `<div class="cmdk-empty">No matching commands for “${escapeHtml(q)}”.</div>`;
            return;
        }

        const groups = new Map();
        filtered.forEach((cmd, idx) => {
            if (!groups.has(cmd.group)) groups.set(cmd.group, []);
            groups.get(cmd.group).push({ cmd, idx });
        });

        let html = '';
        for (const [groupName, items] of groups.entries()) {
            html += `<div class="cmdk-group-label">${escapeHtml(groupName)}</div>`;
            for (const { cmd, idx } of items) {
                const isSelected = idx === selectedIndex;
                html += `<button type="button" class="cmdk-item${isSelected ? ' selected' : ''}" role="option" aria-selected="${isSelected}" data-cmd-index="${idx}">
                    <span class="cmdk-item-title">${escapeHtml(cmd.title)}</span>
                    <span class="cmdk-item-hint">${escapeHtml(cmd.hint)}</span>
                </button>`;
            }
        }
        resultsContainer.innerHTML = html;

        resultsContainer.querySelectorAll('.cmdk-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.getAttribute('data-cmd-index'));
                executeCommand(idx);
            });
            btn.addEventListener('mouseenter', () => {
                selectedIndex = Number(btn.getAttribute('data-cmd-index'));
                updateSelectionStyles();
            });
        });
    }

    function updateSelectionStyles() {
        const items = resultsContainer.querySelectorAll('.cmdk-item');
        items.forEach(item => {
            const idx = Number(item.getAttribute('data-cmd-index'));
            const active = idx === selectedIndex;
            item.classList.toggle('selected', active);
            item.setAttribute('aria-selected', String(active));
            if (active) item.scrollIntoView({ block: 'nearest' });
        });
    }

    function executeCommand(index) {
        const item = filtered[index];
        if (!item) return;
        closePalette();
        item.action();
    }

    function openPalette() {
        lastFocusedEl = document.activeElement;
        overlay.hidden = false;
        overlay.setAttribute('aria-hidden', 'false');
        input.value = '';
        selectedIndex = 0;
        renderList();
        requestAnimationFrame(() => input.focus());
    }

    function closePalette() {
        if (overlay.hidden) return;
        overlay.hidden = true;
        overlay.setAttribute('aria-hidden', 'true');
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
        }
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, ch => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[ch]));
    }

    triggers.forEach(btn => btn.addEventListener('click', openPalette));

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closePalette();
    });

    input.addEventListener('input', () => {
        selectedIndex = 0;
        renderList();
    });

    input.addEventListener('keydown', (e) => {
        if (!filtered.length && e.key !== 'Escape') return;
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = (selectedIndex + 1) % filtered.length;
            updateSelectionStyles();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
            updateSelectionStyles();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            executeCommand(selectedIndex);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            closePalette();
        }
    });

    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (overlay.hidden) {
                openPalette();
            } else {
                closePalette();
            }
        } else if (e.key === 'Escape' && !overlay.hidden) {
            e.preventDefault();
            closePalette();
        }
    });
}

// --- Application Bootstrap (Zero-Fetch Immediate DOM Init) ---
function bootstrap() {
    const toggleTheme = initTheme();
    initProgressBar();
    initScrollSpy();
    initEmailCopy();
    initProjectFilters();
    initExpandToggles();
    initContactForm();
    initCommandPalette(toggleTheme);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
} else {
    bootstrap();
}
