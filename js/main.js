(function () {
    'use strict';

    const sidebar = document.getElementById('sidebar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const railLinks = Array.from(document.querySelectorAll('.rail-link'));
    const panels = Array.from(document.querySelectorAll('.canvas section[id]'));
    const filterButtons = Array.from(document.querySelectorAll('.f-btn'));
    const filterables = Array.from(document.querySelectorAll('.spotlight, .acc-item'));
    const accItems = Array.from(document.querySelectorAll('.acc-item'));
    const expandAllBtn = document.getElementById('expand-all');
    const copyEmailBtn = document.getElementById('copy-email');
    const currentYear = document.getElementById('current-year');
    const desktopQuery = window.matchMedia('(min-width: 64.01rem)');

    /* 1. Mobile Navigation Drawer */
    function setDrawer(open) {
        if (!sidebar || !mobileMenuBtn) return;
        sidebar.classList.toggle('is-open', open);
        document.body.classList.toggle('drawer-open', open);
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
        mobileMenuBtn.textContent = open ? 'CERRAR' : 'MENÚ';
    }

    mobileMenuBtn?.addEventListener('click', function () {
        setDrawer(mobileMenuBtn.getAttribute('aria-expanded') !== 'true');
    });

    railLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            setDrawer(false);
        });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && mobileMenuBtn?.getAttribute('aria-expanded') === 'true') {
            setDrawer(false);
            mobileMenuBtn.focus();
        }
    });

    desktopQuery.addEventListener('change', function (event) {
        if (event.matches) setDrawer(false);
    });

    /* 2. Active Section Highlight in Left Rail */
    function setActiveRail(id) {
        railLinks.forEach(function (link) {
            const active = link.getAttribute('href') === '#' + id;
            link.classList.toggle('is-active', active);
            if (active) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    if ('IntersectionObserver' in window && panels.length > 0) {
        const observer = new IntersectionObserver(function (entries) {
            const visible = entries
                .filter(function (entry) { return entry.isIntersecting; })
                .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });

            if (visible[0]) {
                setActiveRail(visible[0].target.id);
            }
        }, {
            rootMargin: '-20% 0px -65% 0px',
            threshold: [0, 0.1, 0.25]
        });

        panels.forEach(function (panel) {
            observer.observe(panel);
        });
    }

    /* 3. Interactive Technical Dossier Accordions */
    function setAccordionState(item, open) {
        const btn = item.querySelector('.acc-toggle');
        item.classList.toggle('is-open', open);
        if (btn) {
            btn.setAttribute('aria-expanded', String(open));
            btn.textContent = open ? 'Ocultar −' : 'Detalles +';
        }
    }

    accItems.forEach(function (item) {
        const btn = item.querySelector('.acc-toggle');
        btn?.addEventListener('click', function () {
            const next = !item.classList.contains('is-open');
            setAccordionState(item, next);
        });
    });

    expandAllBtn?.addEventListener('click', function () {
        const expanded = expandAllBtn.getAttribute('aria-expanded') === 'true';
        const next = !expanded;
        accItems.forEach(function (item) {
            setAccordionState(item, next);
        });
        expandAllBtn.setAttribute('aria-expanded', String(next));
        expandAllBtn.textContent = next ? 'Contraer fichas' : 'Expandir fichas';
    });

    /* 4. Category Filter */
    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            const filter = button.getAttribute('data-filter') || 'all';

            filterButtons.forEach(function (btn) {
                const active = btn === button;
                btn.classList.toggle('is-active', active);
                btn.setAttribute('aria-pressed', String(active));
            });

            filterables.forEach(function (item) {
                const cats = (item.getAttribute('data-category') || '').split(/\s+/);
                const match = filter === 'all' || cats.includes(filter);
                item.classList.toggle('is-hidden', !match);
            });
        });
    });

    /* 5. Copy Email */
    copyEmailBtn?.addEventListener('click', function () {
        const email = copyEmailBtn.getAttribute('data-email');
        if (!email) return;
        const original = copyEmailBtn.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(function () {
                copyEmailBtn.textContent = 'CORREO COPIADO';
                window.setTimeout(function () {
                    copyEmailBtn.textContent = original;
                }, 2000);
            }).catch(function () {});
        }
    });

    /* 6. Footer Year */
    if (currentYear) {
        currentYear.textContent = String(new Date().getFullYear());
    }
})();
