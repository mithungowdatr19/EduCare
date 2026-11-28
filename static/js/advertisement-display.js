document.addEventListener("DOMContentLoaded", () => {
    const screen = document.getElementById("advertisementScreen");
    const empty = document.getElementById("advertisementEmpty");
    const controls = document.getElementById("advertisementControls");
    const pauseButton = document.getElementById("adPauseButton");
    const nextButton = document.getElementById("adNextButton");
    const indicator = document.getElementById("adIndicator");

    if (!screen || !empty || !controls) return;

    const IMAGE_DURATION = 6000;
    const TRANSITION_DURATION = 750;

    let advertisements = [];
    let currentIndex = 0;
    let timer = null;
    let paused = false;
    let currentVideo = null;
    let requestVersion = 0;

    function clearTimer() {
        if (timer) {
            clearTimeout(timer);
            timer = null;
        }
    }

    function updateIndicator() {
        indicator.textContent =
            `${currentIndex + 1} of ${advertisements.length}`;
    }

    function scheduleNext(delay = IMAGE_DURATION) {
        clearTimer();

        if (paused || advertisements.length <= 1) return;

        timer = setTimeout(() => {
            showAdvertisement((currentIndex + 1) % advertisements.length);
        }, delay);
    }

    function showAdvertisement(index) {
        if (!advertisements.length) return;

        clearTimer();

        const version = ++requestVersion;
        currentIndex = index;
        const ad = advertisements[index];

        if (currentVideo) {
            currentVideo.pause();
            currentVideo.removeAttribute("src");
            currentVideo.load();
            currentVideo = null;
        }

        const previousMedia = screen.querySelector(".advertisement-media");
        if (previousMedia) {
            previousMedia.classList.remove("active");
            setTimeout(() => previousMedia.remove(), TRANSITION_DURATION);
        }

        const media = document.createElement(
            ad.media_type === "video" ? "video" : "img"
        );

        media.className = "advertisement-media";
        media.src = ad.url;

        if (ad.media_type === "video") {
            media.muted = true;
            media.autoplay = true;
            media.playsInline = true;
            media.preload = "auto";
            media.controls = false;
            currentVideo = media;

            media.addEventListener("ended", () => {
                if (!paused && version === requestVersion) {
                    showAdvertisement(
                        (currentIndex + 1) % advertisements.length
                    );
                }
            });

            media.addEventListener("error", () => {
                if (version === requestVersion) {
                    scheduleNext(1500);
                }
            });
        } else {
            media.alt = ad.title || "EduCare advertisement";

            media.addEventListener("error", () => {
                if (version === requestVersion) {
                    scheduleNext(1500);
                }
            });
        }

        screen.appendChild(media);

        const caption = document.createElement("div");
        caption.className = "advertisement-caption";
        caption.textContent = ad.title || "EduCare";
        screen.appendChild(caption);

        empty.hidden = true;
        controls.hidden = false;
        updateIndicator();

        requestAnimationFrame(() => {
            if (version === requestVersion) {
                media.classList.add("active");
            }
        });

        if (ad.media_type === "video") {
            if (!paused) {
                media.play().catch(() => {
                    scheduleNext(IMAGE_DURATION);
                });
            }
        } else {
            scheduleNext();
        }
    }

    function togglePause() {
        paused = !paused;

        pauseButton.textContent = paused
            ? "Resume rotation"
            : "Pause rotation";

        pauseButton.setAttribute("aria-pressed", String(paused));

        if (paused) {
            clearTimer();
            if (currentVideo) currentVideo.pause();
        } else if (currentVideo) {
            currentVideo.play().catch(() => scheduleNext());
        } else {
            scheduleNext();
        }
    }

    pauseButton.addEventListener("click", togglePause);

    nextButton.addEventListener("click", () => {
        if (advertisements.length > 1) {
            showAdvertisement((currentIndex + 1) % advertisements.length);
        }
    });

    async function loadAdvertisements() {
        try {
            const response = await fetch("/api/advertisements", {
                cache: "no-store"
            });

            if (!response.ok) {
                throw new Error("Advertisement feed unavailable");
            }

            const data = await response.json();

            advertisements = Array.isArray(data)
                ? data.filter(ad =>
                    ad &&
                    typeof ad.url === "string" &&
                    ["image", "video"].includes(ad.media_type)
                )
                : [];

            if (advertisements.length === 0) {
                empty.hidden = false;
                controls.hidden = true;
                return;
            }

            showAdvertisement(0);
        } catch (error) {
            console.error("EduCare advertisement loading failed:", error);
            empty.hidden = false;
            controls.hidden = true;
        }
    }

    loadAdvertisements();
});
