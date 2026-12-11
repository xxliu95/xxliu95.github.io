// Wire language switching after the async-loaded header injects #languageSelect
(function () {
    'use strict';

    var wired = false;

    function currentLang() {
        return localStorage.getItem('preferredLanguage') || 'es';
    }

    function applyLanguage(lang) {
        if (typeof window.translatePage !== 'function') {
            return;
        }
        localStorage.setItem('preferredLanguage', lang);
        window.translatePage(lang);
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;

        var languageSelector = document.getElementById('languageSelect');
        if (languageSelector && languageSelector.value !== lang) {
            languageSelector.value = lang;
        }
    }

    function showLanguageNotification(lang) {
        var langNames = { es: 'Español', en: 'English', zh: '中文' };
        var existing = document.querySelector('.language-notification');
        if (existing) {
            existing.remove();
        }

        var notification = document.createElement('div');
        notification.className = 'language-notification';
        notification.textContent = 'Language changed to: ' + (langNames[lang] || lang);
        notification.style.cssText =
            'position:fixed;top:20px;right:20px;background:rgba(99,102,241,0.95);color:#fff;' +
            'padding:1rem 1.5rem;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.3);' +
            'z-index:10000;animation:slideIn 0.3s ease-out;';
        document.body.appendChild(notification);

        setTimeout(function () {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(function () {
                notification.remove();
            }, 300);
        }, 3000);
    }

    function syncSelector() {
        var languageSelector = document.getElementById('languageSelect');
        if (!languageSelector) {
            return;
        }
        languageSelector.value = currentLang();
    }

    function setup() {
        if (typeof window.translatePage !== 'function') {
            return;
        }
        applyLanguage(currentLang());
        syncSelector();
    }

    // Delegation: works even when #languageSelect is injected later via fetch(header.html)
    if (!wired) {
        wired = true;
        document.addEventListener('change', function (e) {
            var target = e.target;
            if (!target || target.id !== 'languageSelect') {
                return;
            }
            var selectedLang = target.value;
            applyLanguage(selectedLang);
            showLanguageNotification(selectedLang);
            document.dispatchEvent(
                new CustomEvent('languageChanged', { detail: { lang: selectedLang } })
            );
        });
    }

    document.addEventListener('headerLoaded', setup);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }

    // Retry briefly in case header fetch is slow and headerLoaded was missed
    var tries = 0;
    var retry = setInterval(function () {
        tries += 1;
        if (document.getElementById('languageSelect') || tries > 20) {
            clearInterval(retry);
            setup();
        }
    }, 100);

    if (!document.getElementById('translation-animations')) {
        var style = document.createElement('style');
        style.id = 'translation-animations';
        style.textContent =
            '@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}' +
            '@keyframes slideOut{from{transform:translateX(0);opacity:1}to{transform:translateX(100%);opacity:0}}';
        document.head.appendChild(style);
    }
})();
