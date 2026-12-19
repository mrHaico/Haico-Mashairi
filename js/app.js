/* =========================================================
   IBN HAICO POETRY
   APP.JS
   Main Website Functionality
   Updated Version
   ========================================================= */

"use strict";


/* =========================================================
   1. GLOBAL CONFIGURATION
========================================================= */

const APP_CONFIG = {

    poetName: "Ibn Haico",

    siteName: "Ibn Haico Poetry",

    storageThemeKey: "ibnHaicoTheme",

    storageFavoritesKey: "ibnHaicoFavorites",

    storageAudioKey: "ibnHaicoAudio"

};


/* =========================================================
   2. DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initLoader();

    initHeader();

    initMobileMenu();

    initSearch();

    initTheme();

    initSmoothScroll();

    initStats();

    initFavoriteButtons();

    initPoemActions();

    initNewsletter();

    initGlobalAudioPlayer();

    initScrollAnimations();

    initCurrentYear();

    initImageHandling();

});


/* =========================================================
   3. PAGE LOADER
========================================================= */

function initLoader() {

    const loader =
        document.querySelector(".page-loader");

    if (!loader) return;


    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.classList.add("loaded");

            loader.classList.add("hidden");


            setTimeout(() => {

                loader.style.display = "none";

            }, 500);

        }, 400);

    });

}


/* =========================================================
   4. HEADER ON SCROLL
========================================================= */

function initHeader() {

    const header =
        document.querySelector(
            ".site-header, .header, #siteHeader"
        );

    if (!header) return;


    function handleScroll() {

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }


    window.addEventListener(
        "scroll",
        handleScroll,
        {
            passive: true
        }
    );


    handleScroll();

}


/* =========================================================
   5. MOBILE MENU
========================================================= */

function initMobileMenu() {

    const menuButton =
        document.getElementById("menuButton");


    const mobileMenu =
        document.getElementById("mobileMenu");


    const closeButton =
        document.getElementById("closeMenu");


    if (!menuButton || !mobileMenu) {

        console.warn(
            "Ibn Haico: Mobile menu elements not found."
        );

        return;

    }


    const icon =
        menuButton.querySelector("i");


    /* -----------------------------------------------------
       OPEN MENU
    ----------------------------------------------------- */

    function openMenu() {

        mobileMenu.classList.add("active");

        mobileMenu.classList.add("open");

        menuButton.classList.add("active");

        document.body.classList.add("menu-open");


        menuButton.setAttribute(
            "aria-expanded",
            "true"
        );


        menuButton.setAttribute(
            "aria-label",
            "Close menu"
        );


        mobileMenu.setAttribute(
            "aria-hidden",
            "false"
        );


        if (icon) {

            icon.classList.remove(
                "fa-bars"
            );

            icon.classList.add(
                "fa-xmark"
            );

        }

    }


    /* -----------------------------------------------------
       CLOSE MENU
    ----------------------------------------------------- */

    function closeMenu() {

        mobileMenu.classList.remove("active");

        mobileMenu.classList.remove("open");

        menuButton.classList.remove("active");

        document.body.classList.remove("menu-open");


        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );


        menuButton.setAttribute(
            "aria-label",
            "Open menu"
        );


        mobileMenu.setAttribute(
            "aria-hidden",
            "true"
        );


        if (icon) {

            icon.classList.remove(
                "fa-xmark"
            );

            icon.classList.add(
                "fa-bars"
            );

        }

    }


    /* -----------------------------------------------------
       TOGGLE MENU
    ----------------------------------------------------- */

    function toggleMenu() {

        const isOpen =
            mobileMenu.classList.contains("active") ||
            mobileMenu.classList.contains("open");


        if (isOpen) {

            closeMenu();

        } else {

            openMenu();

        }

    }


    /* -----------------------------------------------------
       MENU BUTTON
    ----------------------------------------------------- */

    menuButton.addEventListener(
        "click",
        function(event) {

            event.preventDefault();

            event.stopPropagation();

            toggleMenu();

        }
    );


    /* -----------------------------------------------------
       CLOSE BUTTON
    ----------------------------------------------------- */

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            function(event) {

                event.preventDefault();

                closeMenu();

            }
        );

    }


    /* -----------------------------------------------------
       MOBILE LINKS
    ----------------------------------------------------- */

    const mobileLinks =
        mobileMenu.querySelectorAll("a");


    mobileLinks.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                closeMenu();

            }
        );

    });


    /* -----------------------------------------------------
       ESCAPE KEY
    ----------------------------------------------------- */

    document.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Escape" &&
                (
                    mobileMenu.classList.contains("active") ||
                    mobileMenu.classList.contains("open")
                )
            ) {

                closeMenu();

            }

        }
    );


    /* -----------------------------------------------------
       CLICK OUTSIDE
    ----------------------------------------------------- */

    document.addEventListener(
        "click",
        function(event) {

            const isOpen =
                mobileMenu.classList.contains("active") ||
                mobileMenu.classList.contains("open");


            if (!isOpen) return;


            if (
                !mobileMenu.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {

                closeMenu();

            }

        }
    );


    /* -----------------------------------------------------
       CLOSE WHEN SCREEN BECOMES DESKTOP
    ----------------------------------------------------- */

    window.addEventListener(
        "resize",
        function() {

            if (window.innerWidth > 900) {

                closeMenu();

            }

        }
    );


    /* -----------------------------------------------------
       GLOBAL MENU API
    ----------------------------------------------------- */

    window.IbnHaicoMenu = {

        open: openMenu,

        close: closeMenu,

        toggle: toggleMenu

    };

}


/* =========================================================
   6. SEARCH
========================================================= */

function initSearch() {

    const searchButtons =
        document.querySelectorAll(
            "#searchButton, " +
            ".search-btn, " +
            ".search-open, " +
            "[data-search-open]"
        );


    const searchOverlay =
        document.querySelector(
            "#searchOverlay, " +
            ".search-overlay"
        );


    if (!searchOverlay) return;


    const searchInput =
        searchOverlay.querySelector(
            "#homeSearchInput, " +
            "#searchInput, " +
            ".search-input, " +
            "[data-search-input], " +
            "input[type='search'], " +
            "input"
        );


    const closeButton =
        searchOverlay.querySelector(
            "#closeSearch, " +
            "#searchClose, " +
            ".close-search, " +
            ".search-close, " +
            "[data-search-close]"
        );


    /* -----------------------------------------------------
       OPEN SEARCH
    ----------------------------------------------------- */

    function openSearch() {

        searchOverlay.classList.add("active");

        searchOverlay.classList.add("open");


        searchOverlay.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.classList.add(
            "search-open"
        );


        setTimeout(() => {

            if (searchInput) {

                searchInput.focus();

            }

        }, 200);

    }


    /* -----------------------------------------------------
       CLOSE SEARCH
    ----------------------------------------------------- */

    function closeSearch() {

        searchOverlay.classList.remove("active");

        searchOverlay.classList.remove("open");


        searchOverlay.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "search-open"
        );

    }


    /* -----------------------------------------------------
       SEARCH BUTTONS
    ----------------------------------------------------- */

    searchButtons.forEach(button => {

        button.addEventListener(
            "click",
            function(event) {

                event.preventDefault();

                openSearch();

            }
        );

    });


    /* -----------------------------------------------------
       CLOSE SEARCH BUTTON
    ----------------------------------------------------- */

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            function(event) {

                event.preventDefault();

                closeSearch();

            }
        );

    }


    /* -----------------------------------------------------
       CLICK OUTSIDE SEARCH BOX
    ----------------------------------------------------- */

    searchOverlay.addEventListener(
        "click",
        function(event) {

            if (
                event.target === searchOverlay
            ) {

                closeSearch();

            }

        }
    );


    /* -----------------------------------------------------
       ESCAPE
    ----------------------------------------------------- */

    document.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Escape" &&
                (
                    searchOverlay.classList.contains("active") ||
                    searchOverlay.classList.contains("open")
                )
            ) {

                closeSearch();

            }

        }
    );


    /* -----------------------------------------------------
       SEARCH ENTER
    ----------------------------------------------------- */

    if (searchInput) {

        searchInput.addEventListener(
            "keydown",
            function(event) {

                if (
                    event.key === "Enter"
                ) {

                    event.preventDefault();


                    const query =
                        searchInput.value.trim();


                    if (!query) {

                        showToast(
                            "Please enter a search term."
                        );

                        return;

                    }


                    performSearch(query);

                }

            }
        );

    }


    /* -----------------------------------------------------
       GLOBAL SEARCH API
    ----------------------------------------------------- */

    window.IbnHaicoSearchOverlay = {

        open: openSearch,

        close: closeSearch

    };

}


/* =========================================================
   7. PERFORM SEARCH
========================================================= */

function performSearch(query) {

    const encodedQuery =
        encodeURIComponent(query);


    window.location.href =
        `poems.html?search=${encodedQuery}`;

}


/* =========================================================
   8. DARK / LIGHT MODE
========================================================= */

function initTheme() {

    const themeButton =
        document.getElementById("themeButton");


    const savedTheme =
        localStorage.getItem(
            APP_CONFIG.storageThemeKey
        );


    /* -----------------------------------------------------
       LOAD SAVED THEME
    ----------------------------------------------------- */

    if (savedTheme === "dark") {

        document.body.classList.add(
            "dark-mode"
        );

    }

    else if (savedTheme === "light") {

        document.body.classList.remove(
            "dark-mode"
        );

    }

    else {

        /* Use device preference */

        if (
            window.matchMedia &&
            window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches
        ) {

            document.body.classList.add(
                "dark-mode"
            );

        }

    }


    updateThemeIcons();


    /* -----------------------------------------------------
       THEME BUTTON
    ----------------------------------------------------- */

    if (themeButton) {

        themeButton.addEventListener(
            "click",
            function(event) {

                event.preventDefault();

                toggleTheme();

            }
        );

    }

}


/* =========================================================
   9. TOGGLE THEME
========================================================= */

function toggleTheme() {

    const isDark =
        document.body.classList.toggle(
            "dark-mode"
        );


    localStorage.setItem(
        APP_CONFIG.storageThemeKey,
        isDark
            ? "dark"
            : "light"
    );


    updateThemeIcons();


    showToast(
        isDark
            ? "Dark mode enabled."
            : "Light mode enabled."
    );

}


/* =========================================================
   10. UPDATE THEME ICON
========================================================= */

function updateThemeIcons() {

    const isDark =
        document.body.classList.contains(
            "dark-mode"
        );


    const buttons =
        document.querySelectorAll(
            "#themeButton, " +
            ".theme-toggle, " +
            "[data-theme-toggle], " +
            "#themeToggle"
        );


    buttons.forEach(button => {

        const icon =
            button.querySelector("i");


        if (!icon) return;


        if (isDark) {

            icon.classList.remove(
                "fa-moon"
            );

            icon.classList.add(
                "fa-sun"
            );


            button.setAttribute(
                "aria-label",
                "Switch to light mode"
            );


            button.setAttribute(
                "title",
                "Light mode"
            );

        }

        else {

            icon.classList.remove(
                "fa-sun"
            );

            icon.classList.add(
                "fa-moon"
            );


            button.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );


            button.setAttribute(
                "title",
                "Dark mode"
            );

        }

    });

}


/* =========================================================
   11. SMOOTH SCROLL
========================================================= */

function initSmoothScroll() {

    const links =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    links.forEach(link => {

        link.addEventListener(
            "click",
            function(event) {

                const targetID =
                    link.getAttribute("href");


                if (
                    !targetID ||
                    targetID === "#"
                ) {

                    return;

                }


                let target = null;


                try {

                    target =
                        document.querySelector(
                            targetID
                        );

                }

                catch (error) {

                    return;

                }


                if (!target) return;


                event.preventDefault();


                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }
        );

    });

}


/* =========================================================
   12. WEBSITE STATISTICS
========================================================= */

function initStats() {

    const stats = {

        poems: 24,

        categories: 6,

        collections: 4

    };


    const poemCount =
        document.getElementById(
            "poemCount"
        );


    const categoryCount =
        document.getElementById(
            "categoryCount"
        );


    const collectionCount =
        document.getElementById(
            "collectionCount"
        );


    if (poemCount) {

        animateNumber(
            poemCount,
            stats.poems
        );

    }


    if (categoryCount) {

        animateNumber(
            categoryCount,
            stats.categories
        );

    }


    if (collectionCount) {

        animateNumber(
            collectionCount,
            stats.collections
        );

    }

}


/* =========================================================
   13. NUMBER ANIMATION
========================================================= */

function animateNumber(
    element,
    target
) {

    const duration = 1000;

    const startTime =
        performance.now();


    function update(currentTime) {

        const elapsed =
            currentTime -
            startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        const value =
            Math.floor(
                progress * target
            );


        element.textContent =
            value;


        if (progress < 1) {

            requestAnimationFrame(
                update
            );

        }

        else {

            element.textContent =
                target;

        }

    }


    requestAnimationFrame(
        update
    );

}


/* =========================================================
   14. FAVORITES
========================================================= */

function getFavorites() {

    try {

        const saved =
            localStorage.getItem(
                APP_CONFIG.storageFavoritesKey
            );


        if (!saved) return [];


        const parsed =
            JSON.parse(saved);


        return Array.isArray(parsed)
            ? parsed
            : [];

    }

    catch (error) {

        return [];

    }

}


/* =========================================================
   15. SAVE FAVORITES
========================================================= */

function saveFavorites(favorites) {

    try {

        localStorage.setItem(
            APP_CONFIG.storageFavoritesKey,
            JSON.stringify(favorites)
        );

    }

    catch (error) {

        console.warn(
            "Unable to save favorites."
        );

    }

}


/* =========================================================
   16. TOGGLE FAVORITE
========================================================= */

function toggleFavorite(poemID) {

    let favorites =
        getFavorites();


    const index =
        favorites.indexOf(poemID);


    if (index === -1) {

        favorites.push(poemID);

        showToast(
            "Poem added to favorites."
        );

    }

    else {

        favorites.splice(
            index,
            1
        );

        showToast(
            "Poem removed from favorites."
        );

    }


    saveFavorites(
        favorites
    );


    updateFavoriteButtons();

}


/* =========================================================
   17. UPDATE FAVORITE BUTTONS
========================================================= */

function updateFavoriteButtons() {

    const favorites =
        getFavorites();


    document
        .querySelectorAll(
            "[data-favorite], " +
            "[data-favorite-id]"
        )
        .forEach(button => {

            const poemID =
                button.dataset.favorite ||
                button.dataset.favoriteId;


            if (!poemID) return;


            const icon =
                button.querySelector("i");


            const isFavorite =
                favorites.includes(poemID);


            button.classList.toggle(
                "active",
                isFavorite
            );


            button.setAttribute(
                "aria-pressed",
                String(isFavorite)
            );


            if (icon) {

                icon.classList.toggle(
                    "fa-solid",
                    isFavorite
                );

                icon.classList.toggle(
                    "fa-regular",
                    !isFavorite
                );

            }

        });

}


/* =========================================================
   18. INIT FAVORITES
========================================================= */

function initFavoriteButtons() {

    document
        .querySelectorAll(
            "[data-favorite], " +
            "[data-favorite-id]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                function(event) {

                    event.preventDefault();

                    event.stopPropagation();


                    const poemID =
                        button.dataset.favorite ||
                        button.dataset.favoriteId;


                    if (poemID) {

                        toggleFavorite(
                            poemID
                        );

                    }

                }
            );

        });


    updateFavoriteButtons();

}


/* =========================================================
   19. POEM ACTIONS
========================================================= */

function initPoemActions() {

    document
        .querySelectorAll(
            "[data-share-poem]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                async function() {

                    const title =
                        button.dataset.title ||
                        "Ibn Haico Poetry";


                    const url =
                        button.dataset.url ||
                        window.location.href;


                    await shareContent(
                        title,
                        url
                    );

                }
            );

        });


    document
        .querySelectorAll(
            "[data-copy-poem]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                async function() {

                    const text =
                        button.dataset.copyPoem;


                    if (!text) return;


                    try {

                        await navigator.clipboard.writeText(
                            text
                        );


                        showToast(
                            "Poem copied successfully."
                        );

                    }

                    catch (error) {

                        showToast(
                            "Unable to copy poem."
                        );

                    }

                }
            );

        });

}


/* =========================================================
   20. SHARE
========================================================= */

async function shareContent(
    title,
    url
) {

    if (navigator.share) {

        try {

            await navigator.share({

                title: title,

                text:
                    `Read "${title}" by Ibn Haico.`,

                url: url

            });

        }

        catch (error) {

            /* User cancelled */

        }

        return;

    }


    try {

        await navigator.clipboard.writeText(
            url
        );


        showToast(
            "Poem link copied."
        );

    }

    catch (error) {

        showToast(
            "Unable to share this poem."
        );

    }

}


/* =========================================================
   21. WHATSAPP SHARE
========================================================= */

function shareToWhatsApp(
    title,
    url
) {

    const message =
        `Read "${title}" by Ibn Haico:\n${url}`;


    const whatsappURL =
        `https://wa.me/?text=${encodeURIComponent(
            message
        )}`;


    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

}


/* =========================================================
   22. NEWSLETTER
========================================================= */

function initNewsletter() {

    const forms =
        document.querySelectorAll(
            ".newsletter-form"
        );


    forms.forEach(form => {

        form.addEventListener(
            "submit",
            function(event) {

                event.preventDefault();


                const input =
                    form.querySelector(
                        "input[type='email']"
                    );


                if (!input) return;


                const email =
                    input.value.trim();


                if (!validateEmail(email)) {

                    showToast(
                        "Please enter a valid email."
                    );


                    input.focus();

                    return;

                }


                showToast(
                    "Thank you for subscribing!"
                );


                form.reset();

            }
        );

    });

}


/* =========================================================
   23. EMAIL VALIDATION
========================================================= */

function validateEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


/* =========================================================
   24. GLOBAL AUDIO PLAYER
========================================================= */

function initGlobalAudioPlayer() {

    const player =
        document.querySelector(
            "#globalAudioPlayer, " +
            ".global-audio-player"
        );


    if (!player) return;


    /*
     * The actual audio engine is handled
     * by player.js.
     *
     * This section only checks compatibility.
     */


    const audio =
        player.querySelector("audio");


    if (!audio) {

        return;

    }


    const playButton =
        player.querySelector(
            "#audioPlay, " +
            "[data-audio-play], " +
            "[data-player-play], " +
            ".play-btn"
        );


    const progress =
        player.querySelector(
            "#audioProgress, " +
            "[data-player-progress], " +
            "input[type='range'], " +
            ".audio-progress"
        );


    if (playButton) {

        playButton.addEventListener(
            "click",
            function() {

                if (audio.paused) {

                    audio.play().catch(() => {

                        showToast(
                            "Unable to play audio."
                        );

                    });

                }

                else {

                    audio.pause();

                }

            }
        );

    }


    audio.addEventListener(
        "play",
        function() {

            updatePlayButton(
                playButton,
                true
            );


            player.classList.add(
                "playing"
            );

        }
    );


    audio.addEventListener(
        "pause",
        function() {

            updatePlayButton(
                playButton,
                false
            );


            player.classList.remove(
                "playing"
            );

        }
    );


    audio.addEventListener(
        "timeupdate",
        function() {

            if (
                !progress ||
                !audio.duration
            ) {

                return;

            }


            progress.value =
                (
                    audio.currentTime /
                    audio.duration
                ) * 100;

        }
    );


    if (progress) {

        progress.addEventListener(
            "input",
            function() {

                if (!audio.duration) {

                    return;

                }


                audio.currentTime =
                    (
                        Number(progress.value) /
                        100
                    ) *
                    audio.duration;

            }
        );

    }

}


/* =========================================================
   25. UPDATE PLAY BUTTON
========================================================= */

function updatePlayButton(
    button,
    playing
) {

    if (!button) return;


    const icon =
        button.querySelector("i");


    if (!icon) return;


    if (playing) {

        icon.classList.remove(
            "fa-play"
        );

        icon.classList.add(
            "fa-pause"
        );

    }

    else {

        icon.classList.remove(
            "fa-pause"
        );

        icon.classList.add(
            "fa-play"
        );

    }

}


/* =========================================================
   26. SCROLL ANIMATIONS
========================================================= */

function initScrollAnimations() {

    const elements =
        document.querySelectorAll(
            ".animate-on-scroll, " +
            ".poem-card, " +
            ".category-card, " +
            ".about-preview, " +
            ".voice-section"
        );


    if (!elements.length) return;


    if (
        !("IntersectionObserver" in window)
    ) {

        elements.forEach(element => {

            element.classList.add(
                "visible"
            );

        });

        return;

    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );


                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {

                threshold: 0.12,

                rootMargin:
                    "0px 0px -40px 0px"

            }
        );


    elements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================================================
   27. TOAST
========================================================= */

function showToast(
    message,
    duration = 3000
) {

    const container =
        document.getElementById(
            "toastContainer"
        );


    let toast =
        container
            ? container.querySelector(".toast")
            : document.querySelector(".toast");


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );


        toast.className =
            "toast";


        if (container) {

            container.appendChild(
                toast
            );

        }

        else {

            document.body.appendChild(
                toast
            );

        }

    }


    /*
     * Preserve toast structure if it exists.
     */

    const messageElement =
        toast.querySelector(
            "#toastMessage"
        );


    if (messageElement) {

        messageElement.textContent =
            message;

    }

    else {

        toast.textContent =
            message;

    }


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toast._timeout
    );


    toast._timeout =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, duration);

}


/* =========================================================
   28. CURRENT YEAR
========================================================= */

function initCurrentYear() {

    const year =
        new Date().getFullYear();


    document
        .querySelectorAll(
            "#currentYear, " +
            "#current-year, " +
            "#mobileYear, " +
            "[data-current-year]"
        )
        .forEach(element => {

            element.textContent =
                year;

        });

}


/* =========================================================
   29. ACTIVE NAVIGATION
========================================================= */

function setActiveNavigation() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop() ||
        "index.html";


    document
        .querySelectorAll(
            ".main-nav a, " +
            ".mobile-nav a, " +
            ".desktop-nav a, " +
            ".mobile-menu a"
        )
        .forEach(link => {

            const href =
                link.getAttribute("href");


            if (!href) return;


            /*
             * Ignore anchors and query-only links.
             */

            if (
                href.startsWith("#") ||
                href.startsWith("http")
            ) {

                return;

            }


            const linkPage =
                href
                    .split("?")[0]
                    .split("#")[0]
                    .split("/")
                    .pop();


            if (
                linkPage === currentPage
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

}


/* =========================================================
   30. BACK TO TOP
========================================================= */

function initBackToTop() {

    const button =
        document.querySelector(
            ".back-to-top"
        );


    if (!button) return;


    window.addEventListener(
        "scroll",
        function() {

            if (
                window.scrollY > 500
            ) {

                button.classList.add(
                    "show"
                );

            }

            else {

                button.classList.remove(
                    "show"
                );

            }

        },
        {
            passive: true
        }
    );


    button.addEventListener(
        "click",
        function() {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================================
   31. IMAGE ERROR HANDLING
========================================================= */

function initImageHandling() {

    document
        .querySelectorAll("img")
        .forEach(image => {

            image.addEventListener(
                "error",
                function() {

                    image.classList.add(
                        "image-error"
                    );

                }
            );

        });

}


/* =========================================================
   32. INITIALIZE BACK TO TOP
========================================================= */

initBackToTop();


/* =========================================================
   33. ACTIVE NAVIGATION
========================================================= */

setActiveNavigation();


/* =========================================================
   34. GLOBAL APP API
========================================================= */

window.IbnHaicoApp = {

    showToast,

    toggleFavorite,

    getFavorites,

    saveFavorites,

    shareContent,

    shareToWhatsApp,

    toggleTheme,

    updateThemeIcons,

    openMenu:
        () => {
            if (
                window.IbnHaicoMenu
            ) {

                window.IbnHaicoMenu.open();

            }
        },

    closeMenu:
        () => {
            if (
                window.IbnHaicoMenu
            ) {

                window.IbnHaicoMenu.close();

            }
        },

    openSearch:
        () => {
            if (
                window.IbnHaicoSearchOverlay
            ) {

                window.IbnHaicoSearchOverlay.open();

            }
        },

    closeSearch:
        () => {
            if (
                window.IbnHaicoSearchOverlay
            ) {

                window.IbnHaicoSearchOverlay.close();

            }
        }

};


/* =========================================================
   MOBILE MENU SYSTEM
========================================================= */

function initMobileMenu() {

    const menuButton = document.getElementById("menuButton");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeMenu = document.getElementById("closeMenu");
    const overlay = document.getElementById("mobileMenuOverlay");

    if (!menuButton || !mobileMenu) {
        console.warn("Mobile menu elements not found.");
        return;
    }

    function openMenu() {
        mobileMenu.classList.add("active");

        if (overlay) {
            overlay.classList.add("active");
        }

        document.body.classList.add("menu-open");

        menuButton.setAttribute("aria-expanded", "true");
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove("active");

        if (overlay) {
            overlay.classList.remove("active");
        }

        document.body.classList.remove("menu-open");

        menuButton.setAttribute("aria-expanded", "false");
    }

    menuButton.addEventListener("click", openMenu);

    if (closeMenu) {
        closeMenu.addEventListener("click", closeMobileMenu);
    }

    if (overlay) {
        overlay.addEventListener("click", closeMobileMenu);
    }

    /* Close when navigation link is clicked */

    document.querySelectorAll(".mobile-nav-link").forEach(link => {

        link.addEventListener("click", () => {
            closeMobileMenu();
        });

    });

    /* ESC key */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });

    /* Mobile search */

    const mobileSearchButton =
        document.getElementById("mobileSearchButton");

    if (mobileSearchButton) {

        mobileSearchButton.addEventListener("click", () => {

            closeMobileMenu();

            const searchButton =
                document.getElementById("searchButton");

            if (searchButton) {
                searchButton.click();
                return;
            }

            const searchOverlay =
                document.getElementById("searchOverlay");

            if (searchOverlay) {
                searchOverlay.classList.add("active");
            }

        });

    }

    /* Mobile theme */

    const mobileThemeButton =
        document.getElementById("mobileThemeButton");

    if (mobileThemeButton) {

        mobileThemeButton.addEventListener("click", () => {

            const themeButton =
                document.getElementById("themeButton");

            if (themeButton) {

                themeButton.click();

            } else {

                document.body.classList.toggle("dark-mode");

                updateMobileThemeUI();

            }

        });

    }

}


/* =========================================================
   MOBILE THEME UI
========================================================= */

function updateMobileThemeUI() {

    const icon =
        document.getElementById("mobileThemeIcon");

    const text =
        document.getElementById("mobileThemeText");

    const status =
        document.getElementById("mobileThemeStatus");

    const darkMode =
        document.body.classList.contains("dark-mode");

    if (darkMode) {

        if (icon) {
            icon.className = "fa-solid fa-sun";
        }

        if (text) {
            text.textContent = "Light Mode";
        }

        if (status) {
            status.textContent = "On";
        }

    } else {

        if (icon) {
            icon.className = "fa-solid fa-moon";
        }

        if (text) {
            text.textContent = "Dark Mode";
        }

        if (status) {
            status.textContent = "Off";
        }

    }

}


/* =========================================================
   OBSERVE THEME CHANGES
========================================================= */

function observeThemeChanges() {

    const observer = new MutationObserver(() => {
        updateMobileThemeUI();
    });

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["class"]
    });

}


/* =========================================================
   PREVENT BACKGROUND SCROLL
========================================================= */

function initMenuScrollLock() {

    const style = document.createElement("style");

    style.textContent = `
        body.menu-open {
            overflow: hidden;
        }
    `;

    document.head.appendChild(style);

}


/* =========================================================
   START MOBILE SYSTEM
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initMobileMenu();
    updateMobileThemeUI();
    observeThemeChanges();
    initMenuScrollLock();

});
/* =========================================================
   END OF APP.JS
========================================================= */