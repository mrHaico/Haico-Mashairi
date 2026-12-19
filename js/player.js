/* ============================================================
   IBN HAICO POETRY PLATFORM
   js/player.js
   Premium Voice + Background Audio Player
   ============================================================ */

(function () {
    "use strict";

    const Player = {

        voice: null,
        background: null,

        currentPoem: null,

        isInitialized: false,
        backgroundEnabled: false,

        defaultVolume: 1,
        backgroundVolume: 0.15,

        init() {

            if (this.isInitialized) {
                return;
            }

            const voiceAudio =
                document.getElementById("voiceAudio");

            if (!voiceAudio) {
                return;
            }

            this.voice = voiceAudio;

            this.loadPoem();

            this.setupVoiceEvents();

            this.setupControls();

            this.setupKeyboard();

            this.isInitialized = true;

        },


        /* ========================================================
           GET CURRENT POEM
        ======================================================== */

        loadPoem() {

            const params =
                new URLSearchParams(
                    window.location.search
                );

            const poemId =
                params.get("id");

            if (!poemId) {
                return;
            }


            if (
                window.IbnHaicoPoems &&
                typeof window.IbnHaicoPoems.getById === "function"
            ) {

                this.currentPoem =
                    window.IbnHaicoPoems.getById(
                        poemId
                    );

            } else if (
                Array.isArray(window.POEMS)
            ) {

                this.currentPoem =
                    window.POEMS.find(
                        poem =>
                            String(poem.id) ===
                            String(poemId)
                    );

            }


            if (!this.currentPoem) {
                return;
            }


            /* Voice */

            if (this.currentPoem.voiceAudio) {

                this.voice.src =
                    this.currentPoem.voiceAudio;

                this.voice.preload =
                    "metadata";

            }


            /* Background music */

            if (
                this.currentPoem.backgroundAudio
            ) {

                this.createBackgroundAudio();

            }


            /* Download */

            this.setupDownload();

        },


        /* ========================================================
           BACKGROUND AUDIO
        ======================================================== */

        createBackgroundAudio() {

            if (this.background) {
                this.background.pause();
                this.background.remove();
            }


            this.background =
                document.createElement("audio");

            this.background.id =
                "backgroundAudio";

            this.background.src =
                this.currentPoem.backgroundAudio;

            this.background.loop = true;

            this.background.preload =
                "auto";

            this.background.volume =
                this.backgroundVolume;

            /*
             * Background music should not appear
             * as another visible player.
             */

            this.background.style.display =
                "none";

            document.body.appendChild(
                this.background
            );

            this.backgroundEnabled =
                true;

        },


        /* ========================================================
           VOICE EVENTS
        ======================================================== */

        setupVoiceEvents() {

            if (!this.voice) {
                return;
            }


            /* Play */

            this.voice.addEventListener(
                "play",
                () => {

                    this.updatePlayButton(true);

                    this.startBackground();

                }
            );


            /* Pause */

            this.voice.addEventListener(
                "pause",
                () => {

                    this.updatePlayButton(false);

                    this.pauseBackground();

                }
            );


            /* End */

            this.voice.addEventListener(
                "ended",
                () => {

                    this.updatePlayButton(false);

                    this.stopBackground();

                    this.resetProgress();

                }
            );


            /* Metadata */

            this.voice.addEventListener(
                "loadedmetadata",
                () => {

                    this.updateDuration();

                }
            );


            /* Time */

            this.voice.addEventListener(
                "timeupdate",
                () => {

                    this.updateProgress();

                }
            );


            /* Volume */

            this.voice.addEventListener(
                "volumechange",
                () => {

                    this.updateVolumeIcon();

                }
            );


            /* Error */

            this.voice.addEventListener(
                "error",
                () => {

                    console.warn(
                        "Ibn Haico Player: Unable to load voice audio."
                    );

                    this.updatePlayButton(false);

                }
            );

        },


        /* ========================================================
           CONTROLS
        ======================================================== */

        setupControls() {

            /* Play button */

            const playButton =
                document.getElementById(
                    "playerPlayButton"
                );


            if (playButton) {

                playButton.addEventListener(
                    "click",
                    () => {

                        this.togglePlay();

                    }
                );

            }


            /* Progress */

            const progress =
                document.getElementById(
                    "playerProgress"
                );


            if (progress) {

                progress.addEventListener(
                    "input",
                    () => {

                        this.seek(
                            progress.value
                        );

                    }
                );

            }


            /* Volume */

            const volume =
                document.getElementById(
                    "playerVolume"
                );


            if (volume) {

                volume.addEventListener(
                    "input",
                    () => {

                        this.setVolume(
                            volume.value
                        );

                    }
                );

            }


            /* Mute */

            const mute =
                document.getElementById(
                    "playerMuteButton"
                );


            if (mute) {

                mute.addEventListener(
                    "click",
                    () => {

                        this.toggleMute();

                    }
                );

            }


            /* Speed */

            const speed =
                document.getElementById(
                    "playerSpeed"
                );


            if (speed) {

                speed.addEventListener(
                    "change",
                    () => {

                        this.setSpeed(
                            speed.value
                        );

                    }
                );

            }

        },


        /* ========================================================
           PLAY / PAUSE
        ======================================================== */

        togglePlay() {

            if (!this.voice) {
                return;
            }

            if (!this.voice.src) {

                console.warn(
                    "Ibn Haico Player: No voice audio found."
                );

                return;
            }


            if (this.voice.paused) {

                const playPromise =
                    this.voice.play();


                if (
                    playPromise &&
                    typeof playPromise.catch ===
                    "function"
                ) {

                    playPromise.catch(
                        error => {

                            console.warn(
                                "Audio playback failed:",
                                error
                            );

                        }
                    );

                }

            } else {

                this.voice.pause();

            }

        },


        /* ========================================================
           BACKGROUND PLAY
        ======================================================== */

        startBackground() {

            if (
                !this.backgroundEnabled ||
                !this.background
            ) {
                return;
            }


            this.background.volume =
                this.backgroundVolume;


            /*
             * Background starts only after
             * the voice starts.
             */

            const playPromise =
                this.background.play();


            if (
                playPromise &&
                typeof playPromise.catch ===
                "function"
            ) {

                playPromise.catch(
                    error => {

                        /*
                         * Some browsers may block
                         * background audio independently.
                         */

                        console.warn(
                            "Background audio could not start:",
                            error
                        );

                    }
                );

            }

        },


        /* ========================================================
           BACKGROUND PAUSE
        ======================================================== */

        pauseBackground() {

            if (!this.background) {
                return;
            }

            this.background.pause();

        },


        /* ========================================================
           BACKGROUND STOP
        ======================================================== */

        stopBackground() {

            if (!this.background) {
                return;
            }

            this.background.pause();

            try {

                this.background.currentTime =
                    0;

            } catch (error) {
                // Ignore reset errors.
            }

        },


        /* ========================================================
           PROGRESS
        ======================================================== */

        updateProgress() {

            if (!this.voice) {
                return;
            }


            const progress =
                document.getElementById(
                    "playerProgress"
                );

            const current =
                document.getElementById(
                    "playerCurrent"
                );


            if (current) {

                current.textContent =
                    this.formatTime(
                        this.voice.currentTime
                    );

            }


            if (
                progress &&
                this.voice.duration &&
                isFinite(this.voice.duration)
            ) {

                progress.value =
                    (
                        this.voice.currentTime /
                        this.voice.duration
                    ) * 100;

            }

        },


        /* ========================================================
           DURATION
        ======================================================== */

        updateDuration() {

            if (!this.voice) {
                return;
            }


            const duration =
                document.getElementById(
                    "playerDuration"
                );


            if (duration) {

                duration.textContent =
                    this.formatTime(
                        this.voice.duration
                    );

            }

        },


        /* ========================================================
           SEEK
        ======================================================== */

        seek(percent) {

            if (
                !this.voice ||
                !this.voice.duration ||
                !isFinite(this.voice.duration)
            ) {
                return;
            }


            const value =
                Number(percent);


            if (isNaN(value)) {
                return;
            }


            this.voice.currentTime =
                (
                    value / 100
                ) *
                this.voice.duration;

        },


        /* ========================================================
           VOLUME
        ======================================================== */

        setVolume(value) {

            if (!this.voice) {
                return;
            }


            let volume =
                Number(value);


            if (isNaN(volume)) {
                return;
            }


            volume =
                Math.max(
                    0,
                    Math.min(
                        1,
                        volume
                    )
                );


            this.voice.volume =
                volume;


            this.voice.muted =
                volume === 0;


            this.updateVolumeIcon();

        },


        /* ========================================================
           MUTE
        ======================================================== */

        toggleMute() {

            if (!this.voice) {
                return;
            }


            this.voice.muted =
                !this.voice.muted;


            this.updateVolumeIcon();

        },


        /* ========================================================
           VOLUME ICON
        ======================================================== */

        updateVolumeIcon() {

            const icon =
                document.getElementById(
                    "playerVolumeIcon"
                );


            if (!icon || !this.voice) {
                return;
            }


            if (
                this.voice.muted ||
                this.voice.volume === 0
            ) {

                icon.className =
                    "fa-solid fa-volume-xmark";

            } else if (
                this.voice.volume < 0.5
            ) {

                icon.className =
                    "fa-solid fa-volume-low";

            } else {

                icon.className =
                    "fa-solid fa-volume-high";

            }

        },


        /* ========================================================
           SPEED
        ======================================================== */

        setSpeed(value) {

            if (!this.voice) {
                return;
            }


            let speed =
                Number(value);


            if (isNaN(speed)) {
                speed = 1;
            }


            this.voice.playbackRate =
                speed;

        },


        /* ========================================================
           PLAY BUTTON UI
        ======================================================== */

        updatePlayButton(isPlaying) {

            const icon =
                document.getElementById(
                    "playerPlayIcon"
                );

            const button =
                document.getElementById(
                    "playerPlayButton"
                );


            if (icon) {

                icon.className =
                    isPlaying
                        ? "fa-solid fa-pause"
                        : "fa-solid fa-play";

            }


            if (button) {

                button.setAttribute(
                    "aria-label",
                    isPlaying
                        ? "Pause poem"
                        : "Play poem"
                );

            }

        },


        /* ========================================================
           RESET
        ======================================================== */

        resetProgress() {

            const progress =
                document.getElementById(
                    "playerProgress"
                );

            const current =
                document.getElementById(
                    "playerCurrent"
                );


            if (progress) {
                progress.value = 0;
            }


            if (current) {
                current.textContent =
                    "00:00";
            }

        },


        /* ========================================================
           DOWNLOAD
        ======================================================== */

        setupDownload() {

            if (
                !this.currentPoem ||
                !this.currentPoem.voiceAudio
            ) {
                return;
            }


            const download =
                document.getElementById(
                    "downloadAudioLink"
                );


            if (!download) {
                return;
            }


            if (
                this.currentPoem.allowDownload
            ) {

                download.href =
                    this.currentPoem.voiceAudio;

                download.download =
                    this.createFileName(
                        this.currentPoem.title
                    );

                download.style.display =
                    "inline-flex";

            } else {

                download.style.display =
                    "none";

            }

        },


        /* ========================================================
           CREATE DOWNLOAD FILE NAME
        ======================================================== */

        createFileName(title) {

            let name =
                String(
                    title || "Ibn Haico Poem"
                );


            name =
                name
                    .trim()
                    .replace(
                        /[^a-zA-Z0-9À-ÿ\s_-]/g,
                        ""
                    )
                    .replace(
                        /\s+/g,
                        "-"
                    );


            return (
                name +
                "-Ibn-Haico.mp3"
            );

        },


        /* ========================================================
           FORMAT TIME
        ======================================================== */

        formatTime(seconds) {

            if (
                !isFinite(seconds) ||
                seconds < 0
            ) {

                return "00:00";

            }


            const minutes =
                Math.floor(
                    seconds / 60
                );


            const secs =
                Math.floor(
                    seconds % 60
                );


            return (
                String(minutes)
                    .padStart(2, "0")
                +
                ":"
                +
                String(secs)
                    .padStart(2, "0")
            );

        },


        /* ========================================================
           KEYBOARD SHORTCUTS
        ======================================================== */

        setupKeyboard() {

            document.addEventListener(
                "keydown",
                event => {

                    if (!this.voice) {
                        return;
                    }


                    const active =
                        document.activeElement;


                    /*
                     * Do not interfere with
                     * inputs/selects/textareas.
                     */

                    if (
                        active &&
                        (
                            active.tagName === "INPUT" ||
                            active.tagName === "SELECT" ||
                            active.tagName === "TEXTAREA"
                        )
                    ) {

                        return;

                    }


                    /* Space */

                    if (
                        event.code === "Space"
                    ) {

                        event.preventDefault();

                        this.togglePlay();

                    }


                    /* Forward 10 seconds */

                    if (
                        event.key === "ArrowRight"
                    ) {

                        event.preventDefault();

                        this.skip(10);

                    }


                    /* Back 10 seconds */

                    if (
                        event.key === "ArrowLeft"
                    ) {

                        event.preventDefault();

                        this.skip(-10);

                    }

                }
            );

        },


        /* ========================================================
           SKIP
        ======================================================== */

        skip(seconds) {

            if (!this.voice) {
                return;
            }


            if (
                !isFinite(
                    this.voice.duration
                )
            ) {
                return;
            }


            this.voice.currentTime =
                Math.max(
                    0,
                    Math.min(
                        this.voice.duration,
                        this.voice.currentTime +
                        seconds
                    )
                );

        },


        /* ========================================================
           PUBLIC METHODS
        ======================================================== */

        play() {

            if (this.voice) {

                this.voice.play();

            }

        },


        pause() {

            if (this.voice) {

                this.voice.pause();

            }

        },


        stop() {

            if (!this.voice) {
                return;
            }


            this.voice.pause();

            this.voice.currentTime =
                0;


            this.stopBackground();

            this.resetProgress();

        },


        getCurrentTime() {

            return this.voice
                ? this.voice.currentTime
                : 0;

        },


        getDuration() {

            return this.voice
                ? this.voice.duration
                : 0;

        }

    };


    /* ============================================================
       INITIALIZATION
    ============================================================ */

    function initializePlayer() {

        /*
         * Player exists only on poem.html.
         */

        const isPoemPage =
            window.location.pathname
                .toLowerCase()
                .includes("poem.html");


        if (!isPoemPage) {
            return;
        }


        Player.init();

    }


    /* ============================================================
       WAIT FOR DOM
    ============================================================ */

    if (
        document.readyState ===
        "loading"
    ) {

        document.addEventListener(
            "DOMContentLoaded",
            initializePlayer
        );

    } else {

        initializePlayer();

    }


    /* ============================================================
       PUBLIC API
    ============================================================ */

    window.IbnHaicoPlayer =
        Player;

})();