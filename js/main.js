// js/main.js
/**
 * Main Application Logic
 * EduPulse E-Learning Platform
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Hide Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.classList.add('fade-out');
        });
        // Fallback hide
        setTimeout(() => preloader.classList.add('fade-out'), 1000);
    }

    // 2. Dark Mode Toggle
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<i class="bi bi-sun-fill text-warning"></i>';
    }

    themeToggle?.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="bi bi-sun-fill text-warning"></i>';
        }
    });

    // 3. Sticky Navbar Shadow on Scroll
    const navbar = document.getElementById('mainNavbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar?.classList.add('shadow-sm');
        } else {
            navbar?.classList.remove('shadow-sm');
        }
    });

    // 4. Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn?.classList.remove('d-none');
        } else {
            backToTopBtn?.classList.add('d-none');
        }
    });

    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 5. Courses Page Search, Filter & Pagination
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

        if (activePage > Math.ceil(filteredCourses.length / itemsPerPage)) {
            activePage = 1;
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