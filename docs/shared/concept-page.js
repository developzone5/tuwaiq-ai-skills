/* ================================================
   Tuwaiq AI Skills - Shared JavaScript
   Theme toggle, search, progress tracking
   ================================================ */
(function () {
    'use strict';

    var STORAGE_PREFIX = 'tuwaiq-skills-';

    // ---- Theme ----
    function initTheme() {
        var saved = localStorage.getItem(STORAGE_PREFIX + 'theme');
        if (saved === 'dark') document.documentElement.classList.add('dark');
        var btn = document.querySelector('.theme-toggle');
        if (btn) {
            btn.addEventListener('click', function () {
                document.documentElement.classList.toggle('dark');
                var isDark = document.documentElement.classList.contains('dark');
                localStorage.setItem(STORAGE_PREFIX + 'theme', isDark ? 'dark' : 'light');
                btn.textContent = isDark ? '\u2600\uFE0F' : '\uD83C\uDF19';
            });
            btn.textContent = document.documentElement.classList.contains('dark') ? '\u2600\uFE0F' : '\uD83C\uDF19';
        }
    }

    // ---- Hub Search ----
    function initSearch() {
        var input = document.querySelector('.hub-search input');
        if (!input) return;
        input.addEventListener('input', function () {
            var query = input.value.toLowerCase().trim();
            var cards = document.querySelectorAll('.concept-card');
            cards.forEach(function (card) {
                var title = (card.querySelector('.card-title') || {}).textContent || '';
                var desc = (card.querySelector('.card-desc') || {}).textContent || '';
                var match = title.toLowerCase().indexOf(query) !== -1 ||
                    desc.toLowerCase().indexOf(query) !== -1;
                card.style.display = match ? '' : 'none';
            });
            // Hide section titles with no visible cards
            document.querySelectorAll('.category-section').forEach(function (section) {
                var visible = section.querySelectorAll('.concept-card:not([style*="display: none"])');
                section.style.display = visible.length > 0 ? '' : 'none';
            });
        });
    }

    // ---- Hub Progress ----
    function initProgress() {
        var fill = document.querySelector('.hub-progress-fill');
        var text = document.querySelector('.hub-progress-text');
        if (!fill || !text) return;

        var total = 0, checked = 0;
        for (var i = 0; i < localStorage.length; i++) {
            var key = localStorage.key(i);
            if (key && key.indexOf(STORAGE_PREFIX + 'check-') === 0) {
                total++;
                if (localStorage.getItem(key) === 'true') checked++;
            }
        }
        if (total === 0) {
            fill.style.width = '0%';
            text.textContent = 'Start studying to track your progress!';
            return;
        }
        var pct = Math.round((checked / total) * 100);
        fill.style.width = pct + '%';
        text.textContent = checked + ' of ' + total + ' checkpoints completed (' + pct + '%)';
    }

    // ---- Init ----
    function init() {
        initTheme();
        initSearch();
        initProgress();
        if (typeof Prism !== 'undefined') Prism.highlightAll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
