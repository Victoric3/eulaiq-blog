(function () {
    'use strict';

    // ---- Mobile Menu ----
    var menuBtn = document.getElementById('mobile-menu-btn');
    var nav = document.getElementById('nav');

    function openMenu() {
        nav.classList.add('open');
        menuBtn.classList.add('active');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        nav.classList.remove('open');
        menuBtn.classList.remove('active');
        document.body.classList.remove('menu-open');
    }

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function () {
            if (nav.classList.contains('open')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        document.addEventListener('click', function (e) {
            if (nav.contains && nav.classList.contains('open') &&
                !nav.contains(e.target) && !menuBtn.contains(e.target)) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('open')) {
                closeMenu();
            }
        });
    }

    // ---- Reading Progress Bar (post pages) ----
    var postContent = document.querySelector('.post-single');
    if (postContent) {
        var bar = document.createElement('div');
        bar.className = 'reading-progress';
        bar.innerHTML = '<div class="reading-progress-fill"></div>';
        document.body.appendChild(bar);
        var fill = bar.querySelector('.reading-progress-fill');

        var ticking = false;
        function updateProgress() {
            var doc = document.documentElement;
            var scrolled = window.scrollY || doc.scrollTop;
            var height = doc.scrollHeight - doc.clientHeight;
            var pct = height > 0 ? (scrolled / height) * 100 : 0;
            fill.style.width = pct + '%';
            ticking = false;
        }

        window.addEventListener('scroll', function () {
            if (!ticking) {
                window.requestAnimationFrame(updateProgress);
                ticking = true;
            }
        }, { passive: true });
        updateProgress();
    }

    // ---- Copy Link Buttons ----
    var copyBtns = document.querySelectorAll('.copy-link-btn');
    for (var i = 0; i < copyBtns.length; i++) {
        (function (btn) {
            btn.addEventListener('click', function () {
                var url = btn.getAttribute('data-copy');
                var icon = btn.querySelector('i');
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(url).then(function () {
                        icon.className = 'bi bi-check2';
                        btn.classList.add('copied');
                        setTimeout(function () {
                            icon.className = 'bi bi-link-45deg';
                            btn.classList.remove('copied');
                        }, 1800);
                    });
                }
            });
        })(copyBtns[i]);
    }
})();
