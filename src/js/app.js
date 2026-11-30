/*
 * Client-side logic for David Sebelev's personal website.
 * Handles language switching (kk, ru, en), mobile navigation, and scroll reveal.
 * No external dependencies; works when localStorage is empty or blocked.
 */

(function () {
  "use strict";

  var SUPPORTED_LANGS = ["kk", "ru", "en"];
  var STORAGE_KEY = "site_lang";
  var missingKeys = [];

  function readSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (err) {
      // localStorage may be blocked in private browsing or restricted contexts.
    }
    return null;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      // Ignore storage errors; page still functions normally.
    }
  }

  function detectInitialLang() {
    var saved = readSavedLang();
    if (saved) {
      return saved;
    }

    var browserLang = (navigator.language || navigator.userLanguage || "").slice(0, 2).toLowerCase();
    if (SUPPORTED_LANGS.indexOf(browserLang) !== -1) {
      return browserLang;
    }

    return "en";
  }

  function resolveKey(obj, path) {
    if (!obj || !path) {
      return undefined;
    }
    var parts = path.split(".");
    var current = obj;
    for (var i = 0; i < parts.length; i += 1) {
      if (current && Object.prototype.hasOwnProperty.call(current, parts[i])) {
        current = current[parts[i]];
      } else {
        return undefined;
      }
    }
    return typeof current === "string" ? current : undefined;
  }

  function getTranslation(lang, key) {
    var translations = window.TRANSLATIONS || {};
    var value = resolveKey(translations[lang], key);
    if (value !== undefined) {
      return value;
    }

    // Fall back to English and track missing key for testing.
    if (missingKeys.indexOf(lang + ":" + key) === -1) {
      missingKeys.push(lang + ":" + key);
    }
    var fallback = resolveKey(translations.en, key);
    return fallback !== undefined ? fallback : "";
  }

  function updateLanguageButtons(activeLang) {
    for (var i = 0; i < SUPPORTED_LANGS.length; i += 1) {
      var code = SUPPORTED_LANGS[i];
      var btn = document.querySelector('[data-testid="lang-' + code + '"]');
      if (btn) {
        var isActive = code === activeLang;
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        btn.classList.toggle("is-active", isActive);
      }
    }
  }

  function applyLanguage(lang) {
    var targetLang = SUPPORTED_LANGS.indexOf(lang) !== -1 ? lang : "en";
    document.documentElement.lang = targetLang;

    var title = getTranslation(targetLang, "meta.title");
    if (title) {
      document.title = title;
    }

    var metaDesc = document.querySelector('meta[name="description"]');
    var descText = getTranslation(targetLang, "meta.description");
    if (metaDesc && descText) {
      metaDesc.setAttribute("content", descText);
    }

    var textNodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < textNodes.length; i += 1) {
      var el = textNodes[i];
      var key = el.getAttribute("data-i18n");
      var translated = getTranslation(targetLang, key);
      if (translated) {
        el.textContent = translated;
      }
    }

    var attrNodes = document.querySelectorAll("[data-i18n-attr]");
    for (var j = 0; j < attrNodes.length; j += 1) {
      var attrEl = attrNodes[j];
      var pairs = attrEl.getAttribute("data-i18n-attr").split(",");
      for (var k = 0; k < pairs.length; k += 1) {
        var pair = pairs[k].trim();
        var colonIdx = pair.indexOf(":");
        if (colonIdx > 0) {
          var attrName = pair.slice(0, colonIdx).trim();
          var attrKey = pair.slice(colonIdx + 1).trim();
          var attrVal = getTranslation(targetLang, attrKey);
          if (attrVal) {
            attrEl.setAttribute(attrName, attrVal);
          }
        }
      }
    }

    updateLanguageButtons(targetLang);
  }

  function setupLanguageSwitcher() {
    for (var i = 0; i < SUPPORTED_LANGS.length; i += 1) {
      (function (code) {
        var btn = document.querySelector('[data-testid="lang-' + code + '"]');
        if (btn) {
          btn.addEventListener("click", function () {
            applyLanguage(code);
            saveLang(code);
          });
        }
      })(SUPPORTED_LANGS[i]);
    }
  }

  function setupMobileMenu() {
    var menuBtn = document.querySelector('[data-testid="menu"]');
    var nav = document.getElementById("primary-nav");
    if (!menuBtn || !nav) {
      return;
    }

    function setMenuOpen(isOpen) {
      nav.classList.toggle("is-open", isOpen);
      menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }

    menuBtn.addEventListener("click", function () {
      var isOpen = nav.classList.contains("is-open");
      setMenuOpen(!isOpen);
      if (!isOpen) {
        navLinks[0].focus();
      }
    });

    var navLinks = nav.querySelectorAll("a");
    for (var i = 0; i < navLinks.length; i += 1) {
      navLinks[i].addEventListener("click", function () {
        if (nav.classList.contains("is-open")) {
          setMenuOpen(false);
          document.getElementById(this.hash.slice(1)).focus({ preventScroll: true });
        }
      });
    }

    nav.addEventListener("focusout", function (event) {
      if (event.relatedTarget && !nav.contains(event.relatedTarget) && event.relatedTarget !== menuBtn) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (nav.classList.contains("is-open") && !menuBtn.getClientRects().length) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
    document.documentElement.classList.add("menu-ready");
  }

  function setupScrollReveal() {
    var sections = document.querySelectorAll("[data-section]");
    var prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        for (var j = 0; j < entries.length; j += 1) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add("is-visible");
            obs.unobserve(entries[j].target);
          }
        }
      },
      { threshold: 0 }
    );

    for (var k = 0; k < sections.length; k += 1) {
      observer.observe(sections[k]);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var initialLang = detectInitialLang();
    applyLanguage(initialLang);
    setupLanguageSwitcher();
    setupMobileMenu();
    setupScrollReveal();
  });
})();
