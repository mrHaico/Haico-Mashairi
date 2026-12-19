/* =========================================================
   IBN HAICO POETRY PLATFORM
   FILE: js/poems.js

   Current:
   - Local JavaScript data
   - Search
   - Category filter
   - Mood filter
   - Sorting
   - Favorites
   - Views
   - Audio indicator
   - Poem cards
   - URL navigation

   Future:
   - Supabase Database
   - Supabase Storage
   - Admin dashboard
========================================================= */

(function () {
    "use strict";

    /* =====================================================
       1. POEMS DATA
    ===================================================== */

    let POEMS = [
        {
            id: 1,
            title: "Moyo Wangu",
            category: "Mapenzi",
            mood: "Romantic",
            excerpt:
                "Moyo wangu umeandika jina lako kwenye ukurasa ambao hauwezi kufutika.",
            content:
                "Moyo wangu umeandika jina lako,\n\nKwenye ukurasa usio na mwisho,\nKwenye kumbukumbu zisizofutika,\nNa kwenye ndoto zinazoniamsha kila asubuhi.\n\nWewe si neno katika maisha yangu,\nWewe ni maana ya sentensi nzima.",
            coverImage: "assets/images/moyo-wangu.jpeg",
            voiceAudio: "assets/audio/moyo-wangu.mp3",
            backgroundAudio: "assets/audio/soft-love.mp3",
            tags: ["mapenzi", "moyo", "upendo"],
            status: "published",
            featured: true,
            poemOfTheDay: true,
            allowDownload: true,
            views: 245,
            favorites: 31,
            createdAt: "2026-09-01",
            publishedAt: "2026-09-01"
        },

        {
            id: 2,
            title: "Safari ya Maisha",
            category: "Maisha",
            mood: "Inspirational",
            excerpt:
                "Maisha ni safari yenye milima, mabonde, machozi na tabasamu.",
            content:
                "Maisha ni safari,\n\nWakati mwingine njia huwa ndefu,\nWakati mwingine miguu huchoka,\nLakini moyo usikate tamaa.\n\nKila hatua ina somo,\nKila kuanguka kuna funzo,\nNa kila asubuhi ni nafasi mpya.",
            coverImage: "assets/images/safari-ya-maisha.jpeg",
            voiceAudio: "assets/audio/safari-ya-maisha.mp3",
            backgroundAudio: "assets/audio/inspiration.mp3",
            tags: ["maisha", "hamasa", "safari"],
            status: "published",
            featured: true,
            poemOfTheDay: false,
            allowDownload: true,
            views: 189,
            favorites: 22,
            createdAt: "2026-08-27",
            publishedAt: "2026-08-27"
        },

        {
            id: 3,
            title: "Kalam Yangu",
            category: "Ushairi",
            mood: "Reflective",
            excerpt:
                "Kalamu yangu huongea pale ambapo moyo wangu hushindwa kusema.",
            content:
                "Kalamu yangu,\n\nNi rafiki wa kimya changu,\nNi sauti ya mawazo yangu,\nNi daraja kati ya moyo na dunia.\n\nNikiandika,\nNafungua milango ya nafsi,\nNa kila neno huwa sehemu ya historia.",
            coverImage: "assets/images/kalam-yangu.jpeg",
            voiceAudio: "assets/audio/kalam-yangu.mp3",
            backgroundAudio: "",
            tags: ["kalamu", "ushairi", "maandishi"],
            status: "published",
            featured: false,
            poemOfTheDay: false,
            allowDownload: false,
            views: 156,
            favorites: 18,
            createdAt: "2026-08-20",
            publishedAt: "2026-08-20"
        },

        {
            id: 4,
            title: "Nguvu ya Ndoto",
            category: "Hamasa",
            mood: "Motivational",
            excerpt:
                "Usiogope kuota kubwa, kwa sababu ndoto ndiyo mwanzo wa safari.",
            content:
                "Usiogope kuota,\n\nHata dunia ikisema huwezi,\nHata njia ikiwa giza,\nEndelea mbele.\n\nNdoto kubwa huhitaji moyo mkubwa,\nNa mafanikio huanza pale unapoamua kutokata tamaa.",
            coverImage: "assets/images/nguvu-ya-ndoto.jpeg",
            voiceAudio: "",
            backgroundAudio: "",
            tags: ["ndoto", "hamasa", "mafanikio"],
            status: "published",
            featured: true,
            poemOfTheDay: false,
            allowDownload: false,
            views: 321,
            favorites: 45,
            createdAt: "2026-08-15",
            publishedAt: "2026-08-15"
        },

        {
            id: 5,
            title: "Mji Wangu",
            category: "Jamii",
            mood: "Emotional",
            excerpt:
                "Mji wangu una hadithi za watu, ndoto na maisha yanayopigania kesho.",
            content:
                "Mji wangu,\n\nUnaamka na matumaini,\nUnalala na mawazo,\nLakini watu wako hawakati tamaa.\n\nKatika kila kona kuna hadithi,\nKatika kila uso kuna safari,\nNa katika kila moyo kuna ndoto.",
            coverImage: "assets/images/mji-wangu.jpeg",
            voiceAudio: "assets/audio/mji-wangu.mp3",
            backgroundAudio: "assets/audio/calm.mp3",
            tags: ["jamii", "mji", "watu"],
            status: "published",
            featured: false,
            poemOfTheDay: false,
            allowDownload: true,
            views: 98,
            favorites: 11,
            createdAt: "2026-08-10",
            publishedAt: "2026-08-10"
        },

        {
            id: 6,
            title: "Mbele Bado Kuna Kesho",
            category: "Maisha",
            mood: "Hopeful",
            excerpt:
                "Leo inaweza kuwa ngumu, lakini kesho bado ipo na ina nafasi mpya.",
            content:
                "Usilie kwa yaliyopita,\n\nUsiogope yaliyopo,\nNa usikimbie yajayo.\n\nMbele bado kuna kesho,\nBado kuna nafasi,\nBado kuna sababu ya kuamini.",
            coverImage: "assets/images/kesho.jpeg",
            voiceAudio: "",
            backgroundAudio: "",
            tags: ["kesho", "tumaini", "maisha"],
            status: "published",
            featured: false,
            poemOfTheDay: false,
            allowDownload: true,
            views: 278,
            favorites: 37,
            createdAt: "2026-08-05",
            publishedAt: "2026-08-05"
        },

        {
            id: 7,
            title: "Kimya Cha Usiku",
            category: "Hisia",
            mood: "Sad",
            excerpt:
                "Usiku unapokuwa kimya, moyo huanza kusimulia yale yaliyofichwa.",
            content:
                "Usiku unaponyamaza,\n\nMawazo huongea,\nMacho huangalia giza,\nNa moyo hukumbuka.\n\nKuna maneno ambayo hayakusemwa,\nKuna machozi ambayo hayakuonekana,\nNa kuna hadithi ambazo bado hazijaisha.",
            coverImage: "assets/images/kimya-cha-usiku.jpeg",
            voiceAudio: "assets/audio/kimya-cha-usiku.mp3",
            backgroundAudio: "assets/audio/night.mp3",
            tags: ["usiku", "hisia", "upweke"],
            status: "published",
            featured: false,
            poemOfTheDay: false,
            allowDownload: false,
            views: 412,
            favorites: 52,
            createdAt: "2026-07-29",
            publishedAt: "2026-07-29"
        },

        {
            id: 8,
            title: "Imani",
            category: "Imani",
            mood: "Peaceful",
            excerpt:
                "Imani ni mwanga unaobaki hata wakati macho hayaoni njia.",
            content:
                "Imani ni mwanga,\n\nUnaong'aa gizani,\nUnaipa roho nguvu,\nNa moyo matumaini.\n\nWakati njia haionekani,\nEndelea kuamini,\nKwa sababu mwisho wa safari unaweza kuwa karibu kuliko unavyofikiri.",
            coverImage: "assets/images/imani.jpg",
            voiceAudio: "",
            backgroundAudio: "",
            tags: ["imani", "tumaini", "roho"],
            status: "published",
            featured: false,
            poemOfTheDay: false,
            allowDownload: false,
            views: 134,
            favorites: 16,
            createdAt: "2026-07-20",
            publishedAt: "2026-07-20"
        }
    ];


    /* =====================================================
       2. GLOBAL DATA
    ===================================================== */

    // Make data available to other scripts.
    window.POEMS = POEMS;
    window.poems = POEMS;
    window.poemsData = POEMS;


    /* =====================================================
       3. SETTINGS
    ===================================================== */

    const FAVORITES_KEY = "ibnHaicoFavorites";

    let currentPoems = [...POEMS];


    /* =====================================================
       4. DOM ELEMENTS
    ===================================================== */

    const elements = {
        grid: document.getElementById("poemsGrid"),
        empty: document.getElementById("poemsEmpty"),

        search:
            document.getElementById("poemsSearchInput") ||
            document.getElementById("searchInput"),

        category:
            document.getElementById("categoryFilter") ||
            document.getElementById("poemCategoryFilter"),

        mood:
            document.getElementById("moodFilter") ||
            document.getElementById("poemMoodFilter"),

        sort:
            document.getElementById("sortFilter") ||
            document.getElementById("poemSortFilter"),

        resultCount:
            document.getElementById("poemsResultCount") ||
            document.getElementById("resultCount"),

        clear:
            document.getElementById("clearPoemsFilters") ||
            document.getElementById("clearFilters")
    };


    /* =====================================================
       5. HELPERS
    ===================================================== */

    function escapeHTML(value) {
        if (value === null || value === undefined) return "";

        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }


    function getFavorites() {
        try {
            const saved = localStorage.getItem(FAVORITES_KEY);

            if (!saved) return [];

            const parsed = JSON.parse(saved);

            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.warn("Unable to read favorites:", error);
            return [];
        }
    }


    function saveFavorites(favorites) {
        try {
            localStorage.setItem(
                FAVORITES_KEY,
                JSON.stringify(favorites)
            );
        } catch (error) {
            console.warn("Unable to save favorites:", error);
        }
    }


    function isFavorite(id) {
        return getFavorites().includes(Number(id));
    }


    function toggleFavorite(id) {
        const numericId = Number(id);
        let favorites = getFavorites();

        if (favorites.includes(numericId)) {
            favorites = favorites.filter(
                favoriteId => favoriteId !== numericId
            );
        } else {
            favorites.push(numericId);
        }

        saveFavorites(favorites);

        renderPoems(currentPoems);
        showToast(
            favorites.includes(numericId)
                ? "Added to favorites ❤️"
                : "Removed from favorites"
        );
    }


    function showToast(message) {
        let toast = document.getElementById("poemsToast");

        if (!toast) {
            toast = document.createElement("div");
            toast.id = "poemsToast";
            toast.className = "poems-toast";

            toast.style.position = "fixed";
            toast.style.left = "50%";
            toast.style.bottom = "30px";
            toast.style.transform = "translateX(-50%) translateY(20px)";
            toast.style.padding = "12px 18px";
            toast.style.background = "#111827";
            toast.style.color = "#fff";
            toast.style.borderRadius = "12px";
            toast.style.fontSize = "14px";
            toast.style.zIndex = "99999";
            toast.style.opacity = "0";
            toast.style.pointerEvents = "none";
            toast.style.transition = "all .3s ease";

            document.body.appendChild(toast);
        }

        toast.textContent = message;

        requestAnimationFrame(() => {
            toast.style.opacity = "1";
            toast.style.transform =
                "translateX(-50%) translateY(0)";
        });

        clearTimeout(showToast.timer);

        showToast.timer = setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.transform =
                "translateX(-50%) translateY(20px)";
        }, 2200);
    }


    function formatDate(dateString) {
        if (!dateString) return "";

        const date = new Date(dateString);

        if (Number.isNaN(date.getTime())) {
            return dateString;
        }

        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    }


    function truncate(text, length = 130) {
        if (!text) return "";

        if (text.length <= length) return text;

        return text.substring(0, length).trim() + "...";
    }


    function getDefaultImage() {
        return "assets/images/default-poem.jpeg";
    }


    /* =====================================================
       6. BUILD FILTERS
    ===================================================== */

    function buildCategoryFilter() {
        if (!elements.category) return;

        const currentValue = elements.category.value;

        const categories = [
            ...new Set(
                POEMS
                    .filter(poem => poem.status === "published")
                    .map(poem => poem.category)
                    .filter(Boolean)
            )
        ].sort((a, b) => a.localeCompare(b));

        elements.category.innerHTML =
            `<option value="">All Categories</option>` +
            categories
                .map(
                    category =>
                        `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`
                )
                .join("");

        if (
            categories.some(
                category => category === currentValue
            )
        ) {
            elements.category.value = currentValue;
        }
    }


    function buildMoodFilter() {
        if (!elements.mood) return;

        const currentValue = elements.mood.value;

        const moods = [
            ...new Set(
                POEMS
                    .filter(poem => poem.status === "published")
                    .map(poem => poem.mood)
                    .filter(Boolean)
            )
        ].sort((a, b) => a.localeCompare(b));

        elements.mood.innerHTML =
            `<option value="">All Moods</option>` +
            moods
                .map(
                    mood =>
                        `<option value="${escapeHTML(mood)}">${escapeHTML(mood)}</option>`
                )
                .join("");

        if (
            moods.some(
                mood => mood === currentValue
            )
        ) {
            elements.mood.value = currentValue;
        }
    }


    /* =====================================================
       7. FILTER + SORT
    ===================================================== */

    function applyFilters() {
        const searchTerm = elements.search
            ? elements.search.value.trim().toLowerCase()
            : "";

        const category = elements.category
            ? elements.category.value
            : "";

        const mood = elements.mood
            ? elements.mood.value
            : "";

        const sort = elements.sort
            ? elements.sort.value
            : "latest";


        currentPoems = POEMS.filter(poem => {

            // Only published poems appear publicly.
            if (poem.status !== "published") {
                return false;
            }

            // Search
            if (searchTerm) {
                const searchableText = [
                    poem.title,
                    poem.category,
                    poem.mood,
                    poem.excerpt,
                    poem.content,
                    ...(poem.tags || [])
                ]
                    .join(" ")
                    .toLowerCase();

                if (!searchableText.includes(searchTerm)) {
                    return false;
                }
            }

            // Category
            if (
                category &&
                poem.category !== category
            ) {
                return false;
            }

            // Mood
            if (
                mood &&
                poem.mood !== mood
            ) {
                return false;
            }

            return true;
        });


        /* =========================
           SORT
        ========================= */

        switch (sort) {

            case "oldest":
                currentPoems.sort(
                    (a, b) =>
                        new Date(a.createdAt) -
                        new Date(b.createdAt)
                );
                break;

            case "a-z":
            case "az":
                currentPoems.sort(
                    (a, b) =>
                        a.title.localeCompare(b.title)
                );
                break;

            case "z-a":
            case "za":
                currentPoems.sort(
                    (a, b) =>
                        b.title.localeCompare(a.title)
                );
                break;

            case "popular":
            case "most-viewed":
                currentPoems.sort(
                    (a, b) =>
                        (b.views || 0) -
                        (a.views || 0)
                );
                break;

            case "favorites":
                currentPoems.sort(
                    (a, b) =>
                        (b.favorites || 0) -
                        (a.favorites || 0)
                );
                break;

            case "latest":
            default:
                currentPoems.sort(
                    (a, b) =>
                        new Date(b.createdAt) -
                        new Date(a.createdAt)
                );
                break;
        }


        renderPoems(currentPoems);
    }


    /* =====================================================
       8. RENDER POEMS
    ===================================================== */

    function renderPoems(poems) {

        if (!elements.grid) {
            return;
        }


        if (elements.resultCount) {
            elements.resultCount.textContent =
                `${poems.length} ${poems.length === 1 ? "poem" : "poems"}`;
        }


        if (!poems.length) {

            elements.grid.innerHTML = "";

            if (elements.empty) {
                elements.empty.hidden = false;
                elements.empty.style.display = "";
            }

            return;
        }


        if (elements.empty) {
            elements.empty.hidden = true;
            elements.empty.style.display = "none";
        }


        elements.grid.innerHTML = poems
            .map(createPoemCard)
            .join("");


        attachCardEvents();
    }


    /* =====================================================
       9. POEM CARD
    ===================================================== */

    function createPoemCard(poem) {

        const favorite = isFavorite(poem.id);

        const image =
            poem.coverImage ||
            getDefaultImage();

        const audioAvailable =
            Boolean(poem.voiceAudio);


        const tags = Array.isArray(poem.tags)
            ? poem.tags.slice(0, 3)
            : [];


        return `
            <article
                class="poem-card"
                data-poem-id="${escapeHTML(poem.id)}"
            >

                <div class="poem-card-image">

                    <a
                        href="poem.html?id=${encodeURIComponent(poem.id)}"
                        class="poem-image-link"
                        aria-label="Read ${escapeHTML(poem.title)}"
                    >

                        <img
                            src="${escapeHTML(image)}"
                            alt="${escapeHTML(poem.title)}"
                            loading="lazy"
                            onerror="this.onerror=null;this.src='${getDefaultImage()}'"
                        >

                    </a>


                    <div class="poem-card-overlay">

                        ${
                            poem.featured
                                ? `
                                    <span class="poem-badge featured">
                                        <i class="fa-solid fa-star"></i>
                                        Featured
                                    </span>
                                  `
                                : ""
                        }

                        ${
                            poem.poemOfTheDay
                                ? `
                                    <span class="poem-badge today">
                                        <i class="fa-solid fa-sun"></i>
                                        Poem of the Day
                                    </span>
                                  `
                                : ""
                        }

                    </div>


                    <button
                        type="button"
                        class="poem-favorite-button ${favorite ? "active" : ""}"
                        data-favorite-id="${escapeHTML(poem.id)}"
                        aria-label="${
                            favorite
                                ? "Remove from favorites"
                                : "Add to favorites"
                        }"
                        title="${
                            favorite
                                ? "Remove from favorites"
                                : "Add to favorites"
                        }"
                    >
                        <i class="${
                            favorite
                                ? "fa-solid"
                                : "fa-regular"
                        } fa-heart"></i>
                    </button>

                </div>


                <div class="poem-card-body">

                    <div class="poem-card-meta">

                        <span class="poem-category">
                            ${escapeHTML(poem.category || "Poetry")}
                        </span>

                        ${
                            poem.mood
                                ? `
                                    <span class="poem-mood">
                                        ${escapeHTML(poem.mood)}
                                    </span>
                                  `
                                : ""
                        }

                    </div>


                    <h3 class="poem-card-title">

                        <a
                            href="poem.html?id=${encodeURIComponent(poem.id)}"
                        >
                            ${escapeHTML(poem.title)}
                        </a>

                    </h3>


                    <p class="poem-card-excerpt">
                        ${escapeHTML(
                            truncate(poem.excerpt || poem.content)
                        )}
                    </p>


                    ${
                        tags.length
                            ? `
                                <div class="poem-card-tags">

                                    ${tags
                                        .map(
                                            tag => `
                                                <span>
                                                    #${escapeHTML(tag)}
                                                </span>
                                            `
                                        )
                                        .join("")}

                                </div>
                              `
                            : ""
                    }


                    <div class="poem-card-footer">

                        <div class="poem-card-stats">

                            <span title="Views">
                                <i class="fa-regular fa-eye"></i>
                                ${Number(poem.views || 0).toLocaleString()}
                            </span>


                            <span title="Favorites">
                                <i class="fa-regular fa-heart"></i>
                                ${Number(
                                    poem.favorites || 0
                                ).toLocaleString()}
                            </span>


                            ${
                                audioAvailable
                                    ? `
                                        <span
                                            class="audio-available"
                                            title="Audio available"
                                        >
                                            <i class="fa-solid fa-headphones"></i>
                                        </span>
                                      `
                                    : ""
                            }

                        </div>


                        <span class="poem-date">
                            ${formatDate(poem.publishedAt || poem.createdAt)}
                        </span>

                    </div>


                    <a
                        href="poem.html?id=${encodeURIComponent(poem.id)}"
                        class="read-poem-button"
                    >
                        <span>Read Poem</span>
                        <i class="fa-solid fa-arrow-right"></i>
                    </a>

                </div>

            </article>
        `;
    }


    /* =====================================================
       10. CARD EVENTS
    ===================================================== */

    function attachCardEvents() {

        const favoriteButtons =
            document.querySelectorAll(
                "[data-favorite-id]"
            );


        favoriteButtons.forEach(button => {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();
                    event.stopPropagation();

                    const id =
                        this.getAttribute(
                            "data-favorite-id"
                        );

                    toggleFavorite(id);
                }
            );

        });
    }


    /* =====================================================
       11. CLEAR FILTERS
    ===================================================== */

    function clearFilters() {

        if (elements.search) {
            elements.search.value = "";
        }

        if (elements.category) {
            elements.category.value = "";
        }

        if (elements.mood) {
            elements.mood.value = "";
        }

        if (elements.sort) {
            elements.sort.value = "latest";
        }

        applyFilters();
    }


    /* =====================================================
       12. EVENT LISTENERS
    ===================================================== */

    function initEvents() {

        if (elements.search) {

            elements.search.addEventListener(
                "input",
                debounce(applyFilters, 200)
            );

        }


        if (elements.category) {

            elements.category.addEventListener(
                "change",
                applyFilters
            );

        }


        if (elements.mood) {

            elements.mood.addEventListener(
                "change",
                applyFilters
            );

        }


        if (elements.sort) {

            elements.sort.addEventListener(
                "change",
                applyFilters
            );

        }


        if (elements.clear) {

            elements.clear.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    clearFilters();

                }
            );

        }

    }


    /* =====================================================
       13. DEBOUNCE
    ===================================================== */

    function debounce(callback, delay) {

        let timeout;

        return function (...args) {

            clearTimeout(timeout);

            timeout = setTimeout(
                () => callback.apply(this, args),
                delay
            );

        };
    }


    /* =====================================================
       14. URL FILTER SUPPORT
    ===================================================== */

    function applyURLFilters() {

        const params =
            new URLSearchParams(
                window.location.search
            );


        const search =
            params.get("search");

        const category =
            params.get("category");

        const mood =
            params.get("mood");

        const sort =
            params.get("sort");


        if (elements.search && search) {
            elements.search.value = search;
        }


        if (elements.category && category) {
            elements.category.value = category;
        }


        if (elements.mood && mood) {
            elements.mood.value = mood;
        }


        if (elements.sort && sort) {
            elements.sort.value = sort;
        }

    }


    /* =====================================================
       15. PUBLIC API
    ===================================================== */

    window.IbnHaicoPoems = {

        replaceAll: function (items) {
            if (!Array.isArray(items)) return;
            POEMS = items;
            window.POEMS = POEMS; window.poems = POEMS; window.poemsData = POEMS;
            currentPoems = [...POEMS];
            buildCategoryFilter(); buildMoodFilter(); applyFilters();
        },

        getAll: function () {
            return [...POEMS];
        },

        getPublished: function () {
            return POEMS.filter(
                poem => poem.status === "published"
            );
        },

        getById: function (id) {
            return POEMS.find(
                poem => String(poem.id) === String(id)
            );
        },

        getFeatured: function () {
            return POEMS.filter(
                poem =>
                    poem.status === "published" &&
                    poem.featured === true
            );
        },

        getPoemOfTheDay: function () {
            return POEMS.find(
                poem =>
                    poem.status === "published" &&
                    poem.poemOfTheDay === true
            );
        },

        getCategories: function () {
            return [
                ...new Set(
                    POEMS.map(
                        poem => poem.category
                    )
                )
            ];
        },

        getFavorites: function () {
            return getFavorites();
        },

        isFavorite: function (id) {
            return isFavorite(id);
        },

        toggleFavorite: function (id) {
            toggleFavorite(id);
        },

        search: function (term) {

            const value =
                String(term || "")
                    .toLowerCase()
                    .trim();

            if (!value) {
                return this.getPublished();
            }

            return this.getPublished()
                .filter(poem => {

                    const text = [
                        poem.title,
                        poem.category,
                        poem.mood,
                        poem.excerpt,
                        poem.content,
                        ...(poem.tags || [])
                    ]
                        .join(" ")
                        .toLowerCase();

                    return text.includes(value);
                });
        }

    };


    /* =====================================================
       16. INITIALIZE
    ===================================================== */

    function init() {

        buildCategoryFilter();

        buildMoodFilter();

        applyURLFilters();

        initEvents();

        applyFilters();

    }


    /* =====================================================
       17. DOM READY
    ===================================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init
        );

    } else {

        init();

    }

})();
