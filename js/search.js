/* =========================================================
   IBN HAICO POETRY
   SEARCH.JS
   ---------------------------------------------------------
   Handles:
   - Global poem search
   - Search overlay
   - Live search
   - Search suggestions
   - Category search
   - Mood/tag search
   - Keyboard shortcuts
   - Search results rendering
   - Empty states
   ========================================================= */

(function () {
    "use strict";

    /* =====================================================
       CONFIGURATION
       ===================================================== */

    const CONFIG = {
        minCharacters: 1,
        maxResults: 20,
        searchDelay: 150
    };

    let searchTimer = null;

    /* =====================================================
       DOM HELPERS
       ===================================================== */

    function $(selector, parent = document) {
        return parent.querySelector(selector);
    }

    function $$(selector, parent = document) {
        return Array.from(parent.querySelectorAll(selector));
    }

    /* =====================================================
       GET POEMS
       Works with the API from poems.js
       ===================================================== */

    function getPoems() {
        try {
            if (typeof window.getPublishedPoems === "function") {
                return window.getPublishedPoems();
            }

            if (typeof window.getAllPoems === "function") {
                return window.getAllPoems().filter(
                    poem => poem.status === "published"
                );
            }

            if (Array.isArray(window.IBN_HAICO_POEMS)) {
                return window.IBN_HAICO_POEMS.filter(
                    poem => poem.status === "published"
                );
            }

            if (Array.isArray(window.poems)) {
                return window.poems.filter(
                    poem => !poem.status || poem.status === "published"
                );
            }

            return [];
        } catch (error) {
            console.error("Unable to load poems:", error);
            return [];
        }
    }

    /* =====================================================
       NORMALIZE TEXT
       ===================================================== */

    function normalizeText(value) {
        return String(value || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    /* =====================================================
       CREATE SEARCHABLE TEXT
       ===================================================== */

    function getSearchableText(poem) {
        return normalizeText([
            poem.title,
            poem.category,
            poem.mood,
            poem.excerpt,
            poem.content,
            poem.author,
            poem.tags,
            Array.isArray(poem.tags)
                ? poem.tags.join(" ")
                : ""
        ].join(" "));
    }

    /* =====================================================
       SEARCH POEMS
       ===================================================== */

    function searchPoems(query, options = {}) {

        const searchTerm = normalizeText(query);

        if (!searchTerm) {
            return [];
        }

        const poems = getPoems();

        const maxResults =
            options.maxResults || CONFIG.maxResults;

        const terms = searchTerm
            .split(/\s+/)
            .filter(Boolean);

        const results = poems
            .map((poem, index) => {

                const title = normalizeText(poem.title);
                const category = normalizeText(poem.category);
                const mood = normalizeText(poem.mood);
                const excerpt = normalizeText(poem.excerpt);
                const content = normalizeText(poem.content);

                const tags = Array.isArray(poem.tags)
                    ? poem.tags.map(normalizeText).join(" ")
                    : normalizeText(poem.tags);

                const searchable = getSearchableText(poem);

                let score = 0;

                /* Exact title match */
                if (title === searchTerm) {
                    score += 100;
                }

                /* Title starts with query */
                if (title.startsWith(searchTerm)) {
                    score += 70;
                }

                /* Title contains query */
                if (title.includes(searchTerm)) {
                    score += 50;
                }

                /* Category */
                if (category.includes(searchTerm)) {
                    score += 30;
                }

                /* Mood */
                if (mood.includes(searchTerm)) {
                    score += 25;
                }

                /* Tags */
                if (tags.includes(searchTerm)) {
                    score += 25;
                }

                /* Excerpt */
                if (excerpt.includes(searchTerm)) {
                    score += 15;
                }

                /* Content */
                if (content.includes(searchTerm)) {
                    score += 10;
                }

                /* Individual words */
                terms.forEach(term => {

                    if (title.includes(term)) {
                        score += 20;
                    }

                    if (category.includes(term)) {
                        score += 10;
                    }

                    if (tags.includes(term)) {
                        score += 8;
                    }

                    if (mood.includes(term)) {
                        score += 8;
                    }

                    if (searchable.includes(term)) {
                        score += 3;
                    }
                });

                /* Popularity */
                if (Number(poem.views) > 0) {
                    score += Math.min(
                        Number(poem.views) / 100,
                        10
                    );
                }

                return {
                    poem,
                    score,
                    index
                };
            })
            .filter(item => item.score > 0)
            .sort((a, b) => {

                if (b.score !== a.score) {
                    return b.score - a.score;
                }

                return a.index - b.index;
            })
            .slice(0, maxResults)
            .map(item => item.poem);

        return results;
    }

    /* =====================================================
       HIGHLIGHT SEARCH TERM
       ===================================================== */

    function highlightText(text, query) {

        if (!text) {
            return "";
        }

        if (!query) {
            return escapeHTML(text);
        }

        const safeText = escapeHTML(text);
        const safeQuery = escapeRegExp(query);

        if (!safeQuery) {
            return safeText;
        }

        const regex = new RegExp(
            `(${safeQuery})`,
            "gi"
        );

        return safeText.replace(
            regex,
            "<mark>$1</mark>"
        );
    }

    /* =====================================================
       ESCAPE HTML
       ===================================================== */

    function escapeHTML(value) {

        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    /* =====================================================
       ESCAPE REGEX
       ===================================================== */

    function escapeRegExp(value) {

        return String(value || "")
            .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    /* =====================================================
       CREATE POEM URL
       ===================================================== */

    function getPoemURL(poem) {

        if (poem.url) {
            return poem.url;
        }

        if (poem.slug) {
            return `poem.html?slug=${encodeURIComponent(
                poem.slug
            )}`;
        }

        if (poem.id) {
            return `poem.html?id=${encodeURIComponent(
                poem.id
            )}`;
        }

        return "poems.html";
    }

    /* =====================================================
       GET COVER IMAGE
       ===================================================== */

    function getCoverImage(poem) {

        return (
            poem.coverImage ||
            poem.image ||
            "assets/images/default-poem.jpeg"
        );
    }

    /* =====================================================
       SEARCH RESULT CARD
       ===================================================== */

    function createResultCard(poem, query) {

        const title = poem.title || "Untitled Poem";

        const category =
            poem.category || "Poetry";

        const excerpt =
            poem.excerpt ||
            poem.content ||
            "Read this poem by Ibn Haico.";

        const url = getPoemURL(poem);

        const image = getCoverImage(poem);

        return `
            <article class="search-result-card">

                <a
                    href="${url}"
                    class="search-result-image"
                    aria-label="Read ${escapeHTML(title)}"
                >
                    <img
                        src="${escapeHTML(image)}"
                        alt="${escapeHTML(title)}"
                        loading="lazy"
                        onerror="this.src='assets/images/default-poem.jpeg'"
                    >
                </a>

                <div class="search-result-content">

                    <span class="search-result-category">
                        ${escapeHTML(category)}
                    </span>

                    <h3 class="search-result-title">
                        <a href="${url}">
                            ${highlightText(title, query)}
                        </a>
                    </h3>

                    <p class="search-result-excerpt">
                        ${highlightText(
                            truncateText(excerpt, 150),
                            query
                        )}
                    </p>

                    <a
                        href="${url}"
                        class="search-result-link"
                    >
                        Read Poem
                        <i class="fa-solid fa-arrow-right"></i>
                    </a>

                </div>

            </article>
        `;
    }

    /* =====================================================
       TRUNCATE TEXT
       ===================================================== */

    function truncateText(text, maxLength = 150) {

        const clean = String(text || "")
            .replace(/\s+/g, " ")
            .trim();

        if (clean.length <= maxLength) {
            return clean;
        }

        return clean.substring(0, maxLength) + "...";
    }

    /* =====================================================
       RENDER RESULTS
       ===================================================== */

    function renderSearchResults(
        results,
        query,
        container
    ) {

        if (!container) {
            return;
        }

        if (!query) {

            container.innerHTML = `
                <div class="search-empty-state">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <h3>Search Ibn Haico's Poetry</h3>
                    <p>
                        Search by poem title, category,
                        mood, tag or words from the poem.
                    </p>
                </div>
            `;

            return;
        }

        if (!results.length) {

            container.innerHTML = `
                <div class="search-empty-state">

                    <i class="fa-regular fa-face-frown"></i>

                    <h3>
                        No poems found
                    </h3>

                    <p>
                        We couldn't find anything matching
                        "<strong>${escapeHTML(query)}</strong>".
                    </p>

                    <span>
                        Try another word, title or category.
                    </span>

                </div>
            `;

            return;
        }

        container.innerHTML = `
            <div class="search-results-header">
                <span>
                    ${results.length}
                    ${results.length === 1 ? "poem" : "poems"}
                    found
                </span>

                <span>
                    for "${escapeHTML(query)}"
                </span>
            </div>

            <div class="search-results-grid">
                ${results
                    .map(poem =>
                        createResultCard(poem, query)
                    )
                    .join("")}
            </div>
        `;
    }

    /* =====================================================
       FIND SEARCH ELEMENTS
       ===================================================== */

    function getSearchElements() {

        return {

            overlay:
                $("#searchOverlay") ||
                $(".search-overlay"),

            input:
                $("#searchInput") ||
                $(".search-input") ||
                "[data-search-input]",

            results:
                $("#searchResults") ||
                $(".search-results") ||
                "[data-search-results]",

            openButtons:
                $$(
                    "[data-search-open], " +
                    ".search-open, " +
                    ".search-btn"
                ),

            closeButtons:
                $$(
                    "[data-search-close], " +
                    ".search-close"
                )
        };
    }

    /* =====================================================
       FIX INPUT SELECTOR
       ===================================================== */

    function resolveElement(value) {

        if (!value) {
            return null;
        }

        if (typeof value === "string") {
            return $(value);
        }

        return value;
    }

    /* =====================================================
       OPEN SEARCH
       ===================================================== */

    function openSearch() {

        const elements = getSearchElements();

        const overlay = elements.overlay;
        const input = resolveElement(elements.input);

        if (!overlay) {
            return;
        }

        overlay.classList.add("active");
        overlay.classList.add("open");

        overlay.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "search-is-open"
        );

        setTimeout(() => {

            if (input) {
                input.focus();
                input.select();
            }

        }, 100);
    }

    /* =====================================================
       CLOSE SEARCH
       ===================================================== */

    function closeSearch() {

        const elements = getSearchElements();

        const overlay = elements.overlay;

        if (!overlay) {
            return;
        }

        overlay.classList.remove("active");
        overlay.classList.remove("open");

        overlay.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "search-is-open"
        );
    }

    /* =====================================================
       HANDLE SEARCH INPUT
       ===================================================== */

    function handleSearchInput(event) {

        const input = event.target;

        const query = input.value.trim();

        const elements = getSearchElements();

        const resultsContainer =
            resolveElement(elements.results);

        clearTimeout(searchTimer);

        searchTimer = setTimeout(() => {

            if (!query) {

                renderSearchResults(
                    [],
                    "",
                    resultsContainer
                );

                return;
            }

            if (
                query.length <
                CONFIG.minCharacters
            ) {
                return;
            }

            const results =
                searchPoems(query);

            renderSearchResults(
                results,
                query,
                resultsContainer
            );

        }, CONFIG.searchDelay);
    }

    /* =====================================================
       GLOBAL SEARCH FORM
       ===================================================== */

    function handleSearchSubmit(event) {

        event.preventDefault();

        const input = event.target.querySelector(
            "input"
        );

        if (!input) {
            return;
        }

        const query = input.value.trim();

        if (!query) {
            return;
        }

        const results = searchPoems(
            query,
            {
                maxResults: 50
            }
        );

        /*
         * If a dedicated search page exists,
         * send the user there.
         */

        if (
            window.location.pathname.endsWith(
                "search.html"
            )
        ) {
            const elements = getSearchElements();

            renderSearchResults(
                results,
                query,
                resolveElement(elements.results)
            );

            return;
        }

        /*
         * Otherwise store query and open poems page.
         */

        try {
            sessionStorage.setItem(
                "ibnHaicoSearchQuery",
                query
            );
        } catch (error) {
            console.warn(
                "Could not save search query."
            );
        }

        window.location.href =
            `poems.html?search=${encodeURIComponent(
                query
            )}`;
    }

    /* =====================================================
       SEARCH PAGE INITIALIZATION
       ===================================================== */

    function initializeSearchPage() {

        const path =
            window.location.pathname.toLowerCase();

        const isSearchPage =
            path.endsWith("search.html");

        const isPoemsPage =
            path.endsWith("poems.html");

        if (!isSearchPage && !isPoemsPage) {
            return;
        }

        const params =
            new URLSearchParams(
                window.location.search
            );

        let query =
            params.get("search") ||
            params.get("q") ||
            "";

        if (!query) {

            try {
                query =
                    sessionStorage.getItem(
                        "ibnHaicoSearchQuery"
                    ) || "";
            } catch (error) {
                query = "";
            }
        }

        const elements = getSearchElements();

        const input =
            resolveElement(elements.input);

        const resultsContainer =
            resolveElement(elements.results);

        if (input && query) {
            input.value = query;
        }

        if (resultsContainer && query) {

            const results =
                searchPoems(query, {
                    maxResults: 50
                });

            renderSearchResults(
                results,
                query,
                resultsContainer
            );
        }
    }

    /* =====================================================
       CATEGORY SEARCH
       ===================================================== */

    function searchByCategory(category) {

        const value =
            normalizeText(category);

        if (!value) {
            return [];
        }

        return getPoems().filter(poem =>
            normalizeText(
                poem.category
            ).includes(value)
        );
    }

    /* =====================================================
       MOOD SEARCH
       ===================================================== */

    function searchByMood(mood) {

        const value =
            normalizeText(mood);

        if (!value) {
            return [];
        }

        return getPoems().filter(poem =>
            normalizeText(
                poem.mood
            ).includes(value)
        );
    }

    /* =====================================================
       TAG SEARCH
       ===================================================== */

    function searchByTag(tag) {

        const value =
            normalizeText(tag);

        if (!value) {
            return [];
        }

        return getPoems().filter(poem => {

            if (Array.isArray(poem.tags)) {

                return poem.tags.some(
                    item =>
                        normalizeText(item)
                            .includes(value)
                );
            }

            return normalizeText(
                poem.tags
            ).includes(value);
        });
    }

    /* =====================================================
       URL SEARCH
       ===================================================== */

    function performURLSearch(query) {

        const cleanQuery =
            String(query || "").trim();

        if (!cleanQuery) {
            return;
        }

        window.location.href =
            `poems.html?search=${encodeURIComponent(
                cleanQuery
            )}`;
    }

    /* =====================================================
       KEYBOARD SHORTCUT
       ===================================================== */

    function setupKeyboardShortcut() {

        document.addEventListener(
            "keydown",
            event => {

                /*
                 * "/" opens search
                 */

                if (
                    event.key === "/" &&
                    !isTypingElement(
                        event.target
                    )
                ) {

                    event.preventDefault();

                    openSearch();
                }

                /*
                 * Ctrl + K / Cmd + K
                 */

                if (
                    (event.ctrlKey ||
                        event.metaKey) &&
                    event.key.toLowerCase() === "k"
                ) {

                    event.preventDefault();

                    openSearch();
                }

                /*
                 * Escape closes search
                 */

                if (event.key === "Escape") {

                    closeSearch();
                }
            }
        );
    }

    /* =====================================================
       CHECK TYPING ELEMENT
       ===================================================== */

    function isTypingElement(element) {

        if (!element) {
            return false;
        }

        const tag =
            element.tagName.toLowerCase();

        return (
            tag === "input" ||
            tag === "textarea" ||
            tag === "select" ||
            element.isContentEditable
        );
    }

    /* =====================================================
       SETUP SEARCH EVENTS
       ===================================================== */

    function setupSearchEvents() {

        const elements = getSearchElements();

        const input =
            resolveElement(elements.input);

        /*
         * Open buttons
         */

        elements.openButtons.forEach(button => {

            button.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    openSearch();
                }
            );
        });

        /*
         * Close buttons
         */

        elements.closeButtons.forEach(button => {

            button.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    closeSearch();
                }
            );
        });

        /*
         * Search input
         */

        if (input) {

            input.addEventListener(
                "input",
                handleSearchInput
            );

            input.addEventListener(
                "keydown",
                event => {

                    if (
                        event.key === "Enter"
                    ) {

                        const query =
                            input.value.trim();

                        if (query) {
                            performURLSearch(
                                query
                            );
                        }
                    }
                }
            );
        }

        /*
         * Search forms
         */

        $$("form").forEach(form => {

            if (
                form.matches(
                    ".search-form, [data-search-form]"
                )
            ) {

                form.addEventListener(
                    "submit",
                    handleSearchSubmit
                );
            }
        });

        /*
         * Close overlay when clicking backdrop
         */

        const overlay = elements.overlay;

        if (overlay) {

            overlay.addEventListener(
                "click",
                event => {

                    if (
                        event.target === overlay
                    ) {

                        closeSearch();
                    }
                }
            );
        }
    }

    /* =====================================================
       SEARCH BUTTONS WITH DATA-SEARCH
       ===================================================== */

    function setupDirectSearchButtons() {

        $$("[data-search]").forEach(element => {

            element.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    const query =
                        element.dataset.search;

                    if (query) {
                        performURLSearch(
                            query
                        );
                    }
                }
            );
        });
    }

    /* =====================================================
       INITIALIZE
       ===================================================== */

    function initSearch() {

        setupSearchEvents();

        setupDirectSearchButtons();

        setupKeyboardShortcut();

        initializeSearchPage();
    }

    /* =====================================================
       PUBLIC API
       ===================================================== */

    window.IbnHaicoSearch = {

        search: searchPoems,

        searchByCategory,

        searchByMood,

        searchByTag,

        open: openSearch,

        close: closeSearch,

        perform: performURLSearch,

        render: renderSearchResults,

        highlight: highlightText
    };

    /* =====================================================
       START
       ===================================================== */

    if (
        document.readyState ===
        "loading"
    ) {

        document.addEventListener(
            "DOMContentLoaded",
            initSearch
        );

    } else {

        initSearch();
    }

})();