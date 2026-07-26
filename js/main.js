// js/main.js
/**
 * Main Application Logic
 * EduPulse E-Learning Platform
 */

document.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    const themeToggle = document.getElementById('themeToggle');
    const navbar = document.getElementById('mainNavbar');
    const backToTopBtn = document.getElementById('backToTop');

    const setTheme = (theme) => {
        const isDark = theme === 'dark';
        const normalizedTheme = isDark ? 'dark' : 'light';

        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }

        document.documentElement.setAttribute('data-color-scheme', normalizedTheme);
        localStorage.setItem('theme', normalizedTheme);

        if (themeToggle) {
            themeToggle.innerHTML = isDark
                ? '<i class="bi bi-sun-fill text-warning"></i>'
                : '<i class="bi bi-moon-stars-fill"></i>';
            themeToggle.setAttribute('aria-pressed', String(isDark));
            themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        }
    };

    // 1. Hide Preloader
    if (preloader) {
        window.addEventListener('load', () => preloader.classList.add('fade-out'));
        setTimeout(() => preloader.classList.add('fade-out'), 1000);
    }

    // 2. Dark Mode Toggle
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    themeToggle?.addEventListener('click', () => {
        const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
    });

    const body = document.body;
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileDrawerOverlay = document.getElementById('mobileDrawerOverlay');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawerClose = document.getElementById('mobileDrawerClose');
    const drawerThemeToggle = document.getElementById('drawerThemeToggle');
    let drawerIsOpen = false;

    const focusableDrawerSelectors = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const getDrawerFocusable = () => {
        if (!mobileDrawer) return [];
        return Array.from(mobileDrawer.querySelectorAll(focusableDrawerSelectors));
    };

    const handleDrawerKeydown = (event) => {
        if (!drawerIsOpen) return;

        if (event.key === 'Escape') {
            event.preventDefault();
            closeDrawer();
            return;
        }

        if (event.key === 'Tab') {
            const focusable = getDrawerFocusable();
            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    };

    const openDrawer = () => {
        drawerIsOpen = true;
        mobileDrawer?.classList.add('open');
        mobileDrawerOverlay?.classList.add('open');
        body.classList.add('drawer-open');
        mobileDrawer?.setAttribute('aria-hidden', 'false');
        mobileMenuBtn?.setAttribute('aria-expanded', 'true');
        document.addEventListener('keydown', handleDrawerKeydown);

        const focusable = getDrawerFocusable();
        if (focusable.length) focusable[0].focus();
    };

    const closeDrawer = () => {
        drawerIsOpen = false;
        mobileDrawer?.classList.remove('open');
        mobileDrawerOverlay?.classList.remove('open');
        body.classList.remove('drawer-open');
        mobileDrawer?.setAttribute('aria-hidden', 'true');
        mobileMenuBtn?.setAttribute('aria-expanded', 'false');
        document.removeEventListener('keydown', handleDrawerKeydown);
        mobileMenuBtn?.focus();
    };

    mobileMenuBtn?.addEventListener('click', openDrawer);
    mobileDrawerClose?.addEventListener('click', closeDrawer);
    mobileDrawerOverlay?.addEventListener('click', closeDrawer);
    drawerThemeToggle?.addEventListener('click', () => {
        themeToggle?.click();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 992) {
            closeDrawer();
        }
    });

    // 3. Sticky Navbar & Back to Top
    const updateScrollUI = () => {
        const scrollY = window.scrollY;
        navbar?.classList.toggle('shadow-sm', scrollY > 20);
        backToTopBtn?.classList.toggle('d-none', scrollY <= 300);
    };

    updateScrollUI();
    window.addEventListener('scroll', updateScrollUI, { passive: true });

    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 4. Courses Page Search, Filter & Pagination
    const courseSearch = document.getElementById('courseSearch');
    const courseCards = Array.from(document.querySelectorAll('.course-card-item'));
    const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
    const coursePagination = document.getElementById('coursePagination');
    const courseEmptyState = document.getElementById('courseEmptyState');
    const courseCountBadge = document.querySelector('#courseFilters .badge');
    const itemsPerPage = 6;
    let activeCategory = 'all';
    let activeSearch = '';
    let activePage = 1;

    const getFilteredCourses = () => {
        const query = activeSearch.trim().toLowerCase();
        return courseCards.filter((card) => {
            const title = String(card.dataset.title).toLowerCase();
            const instructor = String(card.dataset.instructor).toLowerCase();
            const category = String(card.dataset.category).toLowerCase();
            const matchesCategory = activeCategory === 'all' || category === activeCategory;
            const matchesSearch = !query || title.includes(query) || instructor.includes(query) || category.includes(query);
            return matchesCategory && matchesSearch;
        });
    };

    const renderPagination = (filteredCourses) => {
        if (!coursePagination) return;
        coursePagination.innerHTML = '';
        const totalPages = Math.ceil(filteredCourses.length / itemsPerPage) || 1;
        if (totalPages <= 1) return;

        for (let page = 1; page <= totalPages; page += 1) {
            const listItem = document.createElement('li');
            listItem.className = `page-item ${page === activePage ? 'active' : ''}`;
            const link = document.createElement('button');
            link.type = 'button';
            link.className = 'page-link border-0';
            link.textContent = String(page);
            link.addEventListener('click', () => {
                activePage = page;
                renderCourses();
                window.scrollTo({ top: document.getElementById('courseLibrary')?.offsetTop || 0, behavior: 'smooth' });
            });
            listItem.appendChild(link);
            coursePagination.appendChild(listItem);
        }
    };

    const renderCourses = () => {
        const filteredCourses = getFilteredCourses();
        const start = (activePage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const shownCourses = filteredCourses.slice(start, end);

        if (activePage > Math.ceil(filteredCourses.length / itemsPerPage)) {
            activePage = 1;
        }

        courseCards.forEach((card) => {
            if (shownCourses.includes(card)) {
                card.classList.remove('d-none');
            } else {
                card.classList.add('d-none');
            }
        });

        if (courseCountBadge) {
            courseCountBadge.textContent = `Showing ${filteredCourses.length} course${filteredCourses.length === 1 ? '' : 's'}`;
        }

        if (courseEmptyState) {
            courseEmptyState.classList.toggle('d-none', filteredCourses.length > 0);
        }

        renderPagination(filteredCourses);
    };

    filterChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            filterChips.forEach((button) => button.classList.toggle('active', button === chip));
            activeCategory = chip.dataset.category || 'all';
            activePage = 1;
            renderCourses();
        });
    });

    courseSearch?.addEventListener('input', (event) => {
        activeSearch = String(event.target.value || '');
        activePage = 1;
        renderCourses();
    });

    if (courseCards.length) {
        renderCourses();
    }

    // 6. Newsletter Form Submission (Mock UI)
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterSuccess = document.getElementById('newsletterSuccess');

    newsletterForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        newsletterForm.reset();
        newsletterSuccess?.classList.remove('d-none');
        setTimeout(() => newsletterSuccess?.classList.add('d-none'), 4000);
    });
});