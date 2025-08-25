// small helper used across pages
(function () {
    // add slight page load animation class
    document.addEventListener('DOMContentLoaded', () => {
        document.body.classList.add('loaded');
    });

    // if on step2.html, restore previous selection highlight
    if (location.pathname.endsWith('step2.html')) {
        const sel = localStorage.getItem('selected_course');
        if (sel) {
            document.querySelectorAll('.course-card').forEach(c => {
                if (c.dataset.course === sel) c.classList.add('selected');
            });
        }
    }

    // friendly fallback for older browsers
    window.safeGet = function (key, def = '') {
        try { return localStorage.getItem(key) || def; } catch (e) { return def; }
    };
})();
