document.addEventListener("DOMContentLoaded", function () {

    // OPEN THE SURPRISE

    const startBtn = document.getElementById("startBtn");
    const intro = document.getElementById("intro");
    const mainContent = document.getElementById("mainContent");

    if (startBtn && intro && mainContent) {
        startBtn.addEventListener("click", function () {

            intro.style.transition = "opacity 1s ease";
            intro.style.opacity = "0";

            setTimeout(function () {
                intro.classList.add("hidden");
                mainContent.classList.remove("hidden");

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

                createFloatingHearts();

            }, 1000);
        });
    }


    // FLOATING HEARTS

    function createFloatingHearts() {

        const hearts = ["💗", "💕", "💖", "💘", "❤️", "✨"];

        for (let i = 0; i < 25; i++) {

            setTimeout(function () {

                const heart = document.createElement("div");
                heart.classList.add("floating-heart");

                heart.textContent =
                    hearts[Math.floor(Math.random() * hearts.length)];

                heart.style.left = Math.random() * 100 + "vw";
                heart.style.animationDuration =
                    (Math.random() * 3 + 4) + "s";

                heart.style.fontSize =
                    (Math.random() * 15 + 15) + "px";

                document.body.appendChild(heart);

                setTimeout(() => heart.remove(), 7000);

            }, i * 250);
        }
    }


    // HEART ANIMATION

    const heartStyle = document.createElement("style");

    heartStyle.textContent = `
        .floating-heart {
            position: fixed;
            bottom: -40px;
            z-index: 9999;
            pointer-events: none;
            animation: floatHeart linear forwards;
        }

        @keyframes floatHeart {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }

            100% {
                transform: translateY(-110vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;

    document.head.appendChild(heartStyle);


    // MOON EFFECT

    document.querySelectorAll(".moon").forEach(function (moon) {

        moon.addEventListener("mouseenter", function () {
            moon.style.transform = "scale(1.2)";
        });

        moon.addEventListener("mouseleave", function () {
            moon.style.transform = "";
        });

    });


    // PHOTO POPUP

    const photos = document.querySelectorAll(".photo-card img");

    const photoModal = document.getElementById("photoModal");
    const modalImage = document.getElementById("modalImage");
    const modalCaption = document.getElementById("modalCaption");
    const closeModal = document.getElementById("closeModal");

    photos.forEach(function (photo) {

        photo.addEventListener("click", function () {

            if (!photoModal || !modalImage || !modalCaption) return;

            const card = photo.closest(".photo-card");
            const caption = card.querySelector("p");

            modalImage.src = photo.src;
            modalImage.alt = photo.alt;
            modalCaption.textContent = caption ? caption.textContent : "";

            photoModal.style.display = "flex";
            document.body.style.overflow = "hidden";

        });

    });


    function closePhotoModal() {

        if (!photoModal) return;

        photoModal.style.display = "none";
        document.body.style.overflow = "";

        if (modalImage) {
            modalImage.src = "";
        }
    }

    if (closeModal) {
        closeModal.addEventListener("click", closePhotoModal);
    }

    if (photoModal) {
        photoModal.addEventListener("click", function (event) {
            if (event.target === photoModal) {
                closePhotoModal();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closePhotoModal();
        }
    });


    // BIRTHDAY MUSIC 🎵

   // FRIENDSHIP PLAYLIST CONTROLLER

const musicBtn = document.getElementById("musicBtn");

let players = [];
let currentSong = 0;
let readyPlayers = 0;
let playlistReady = false;

const songIds = [
    "songPlayer1",
    "songPlayer2",
    "songPlayer3"
];

// Load YouTube API
const youtubeScript = document.createElement("script");
youtubeScript.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(youtubeScript);

// Initialize YouTube players
window.onYouTubeIframeAPIReady = function () {

    songIds.forEach((id, index) => {

        players[index] = new YT.Player(id, {

            events: {

                onReady: function () {
                    readyPlayers++;

                    if (readyPlayers === 3) {
                        playlistReady = true;
                    }
                },

                onStateChange: function (event) {

                    if (event.data === YT.PlayerState.ENDED) {

                        currentSong = (currentSong + 1) % 3;

                        players[currentSong].playVideo();
                    }

                    if (event.data === YT.PlayerState.PLAYING) {
                        musicBtn.textContent = "🔇";
                    }

                    if (event.data === YT.PlayerState.PAUSED) {
                        musicBtn.textContent = "🎵";
                    }
                }
            }
        });
    });
};

// Play / Pause button
musicBtn.addEventListener("click", function () {

    if (!playlistReady) {
        alert("Music is getting ready! Please wait a moment 💗");
        return;
    }

    const player = players[currentSong];

    if (player.getPlayerState() === YT.PlayerState.PLAYING) {

        player.pauseVideo();
        musicBtn.textContent = "🎵";

    } else {

        player.playVideo();
        musicBtn.textContent = "🔇";

    }
});

    let audioContext = null;
    let musicTimer = null;
    let musicPlaying = false;
    let currentNote = 0;

    // Original little music-box melody

    const melody = [
        [523.25, 350],
        [523.25, 350],
        [587.33, 700],
        [523.25, 700],
        [698.46, 700],
        [659.25, 1200],

        [523.25, 350],
        [523.25, 350],
        [587.33, 700],
        [523.25, 700],
        [783.99, 700],
        [698.46, 1200],

        [523.25, 350],
        [523.25, 350],
        [1046.50, 700],
        [880.00, 700],
        [698.46, 700],
        [659.25, 700],
        [587.33, 1200]
    ];

    function playNote(frequency, duration) {

        if (!audioContext || !musicPlaying) return;

        const oscillator = audioContext.createOscillator();
        const volume = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        volume.gain.setValueAtTime(0.0001, audioContext.currentTime);

        volume.gain.exponentialRampToValueAtTime(
            0.12,
            audioContext.currentTime + 0.04
        );

        volume.gain.exponentialRampToValueAtTime(
            0.0001,
            audioContext.currentTime + duration / 1000
        );

        oscillator.connect(volume);
        volume.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + duration / 1000 + 0.05);
    }

    function playMelody() {

        if (!musicPlaying) return;

        const note = melody[currentNote];

        playNote(note[0], note[1]);

        currentNote++;

        if (currentNote >= melody.length) {
            currentNote = 0;
        }

        musicTimer = setTimeout(
            playMelody,
            note[1] + 100
        );
    }

    async function startMusic() {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            alert("Your browser does not support music playback.");
            return;
        }

        if (!audioContext) {
            audioContext = new AudioContextClass();
        }

        await audioContext.resume();

        musicPlaying = true;
        currentNote = 0;

        musicBtn.textContent = "🔇";
        musicBtn.setAttribute("aria-label", "Stop birthday music");

        playMelody();
    }

    function stopMusic() {

        musicPlaying = false;

        clearTimeout(musicTimer);

        musicBtn.textContent = "🎵";
        musicBtn.setAttribute("aria-label", "Play birthday music");
    }

    if (musicBtn) {

        musicBtn.addEventListener("click", function () {

            if (musicPlaying) {
                stopMusic();
            } else {
                startMusic();
            }

        });

    }

});
// SECRET SURPRISE 💌

const secretBtn = document.getElementById("secretBtn");
const secretMessage = document.getElementById("secretMessage");

if (secretBtn && secretMessage) {

    secretBtn.addEventListener("click", function () {

        secretMessage.classList.remove("hidden");

        secretBtn.textContent = "I Love You, Moka! ❤️";

        secretBtn.disabled = true;

        createFloatingHearts();

        secretMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
// MAKE A WISH ✨

const makeWishBtn = document.getElementById("makeWishBtn");
const wishResult = document.getElementById("wishResult");

if (makeWishBtn && wishResult) {

    makeWishBtn.addEventListener("click", function () {

        wishResult.classList.remove("hidden");

        makeWishBtn.textContent = "Your Wish Is on Its Way! 💗";

        makeWishBtn.disabled = true;

        createFloatingHearts();

        wishResult.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });

}
    });

}
// =================================
// MOKA 3D MEMORY GALLERY
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const ring = document.getElementById("memoryRing");
    const cards = document.querySelectorAll(".memory-3d-card");

    if (!ring || !cards.length) return;

    let rotation = 0;
    let autoRotate = true;
    let startX = 0;

    const total = cards.length;
    const radius = window.innerWidth < 600 ? 350 : 520;
    const angle = 360 / total;

    // Arrange photos in a 3D circle
    cards.forEach((card, index) => {
        card.style.transform =
            `rotateY(${index * angle}deg) translateZ(${radius}px)`;
    });

    // Automatic rotation
    function animateGallery() {
        if (autoRotate) {
            rotation -= 0.12;
            ring.style.transform = `rotateY(${rotation}deg)`;
        }

        requestAnimationFrame(animateGallery);
    }

    animateGallery();

    // Pause when hovering
    ring.addEventListener("mouseenter", () => {
        autoRotate = false;
    });

    ring.addEventListener("mouseleave", () => {
        autoRotate = true;
    });

    // Navigation buttons
    document.getElementById("nextMemory").addEventListener("click", () => {
        autoRotate = false;
        rotation -= angle;
        ring.style.transform = `rotateY(${rotation}deg)`;
    });

    document.getElementById("prevMemory").addEventListener("click", () => {
        autoRotate = false;
        rotation += angle;
        ring.style.transform = `rotateY(${rotation}deg)`;
    });

    // Drag to rotate
    const scene = document.querySelector(".memory-3d-scene");

    scene.addEventListener("pointerdown", (event) => {
        startX = event.clientX;
        autoRotate = false;
        scene.setPointerCapture(event.pointerId);
    });

    scene.addEventListener("pointermove", (event) => {
        if (!scene.hasPointerCapture(event.pointerId)) return;

        const difference = event.clientX - startX;
        rotation += difference * 0.5;
        startX = event.clientX;

        ring.style.transform = `rotateY(${rotation}deg)`;
    });

    scene.addEventListener("pointerup", () => {
        autoRotate = true;
    });

    // Open image in Lightbox
    const lightbox = document.getElementById("memoryLightbox");
    const lightboxPhoto = document.getElementById("lightboxPhoto");
    const lightboxCaption = document.getElementById("lightboxCaption");

    function openMemory(image) {
        lightboxPhoto.src = image.src;
        lightboxCaption.textContent =
            image.dataset.caption || "A beautiful memory of Moka 💗";

        lightbox.showModal();
    }

    cards.forEach(card => {
        const image = card.querySelector("img");

        image.addEventListener("click", () => {
            openMemory(image);
        });
    });

    // Birthday highlight also opens
    const birthdayPhoto = document.querySelector(".birthday-main-photo");

    birthdayPhoto.addEventListener("click", () => {
        openMemory(birthdayPhoto);
    });

    document.getElementById("closeMemoryLightbox")
        .addEventListener("click", () => {
            lightbox.close();
        });

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });

});// ==============================
// LOVE LETTER GIFT BOX
// ==============================

document.addEventListener("DOMContentLoaded", function () {

    const giftBox = document.getElementById("giftBox");
    const giftContainer = document.getElementById("giftContainer");
    const letterOverlay = document.getElementById("letterOverlay");
    const closeLetter = document.getElementById("closeLetter");
    const giftClickText = document.getElementById("giftClickText");

    let giftOpened = false;

    // OPEN GIFT
    giftContainer.addEventListener("click", function () {

        if (giftOpened) return;

        giftOpened = true;

        giftBox.classList.add("open");

        giftClickText.textContent = "A little surprise from my heart 💗";

        // Floating hearts
        for (let i = 0; i < 25; i++) {

            setTimeout(() => {

                const heart = document.createElement("span");

                heart.innerHTML = ["💗", "💕", "✨", "💖"][
                    Math.floor(Math.random() * 4)
                ];

                heart.style.position = "fixed";
                heart.style.left = Math.random() * 100 + "vw";
                heart.style.bottom = "0";
                heart.style.fontSize = (15 + Math.random() * 25) + "px";
                heart.style.zIndex = "100000";
                heart.style.pointerEvents = "none";

                document.body.appendChild(heart);

                heart.animate(
                    [
                        { transform: "translateY(0) scale(0)", opacity: 1 },
                        { transform: "translateY(-100vh) scale(1.5)", opacity: 0 }
                    ],
                    {
                        duration: 2500 + Math.random() * 1500,
                        easing: "ease-out"
                    }
                );

                setTimeout(() => heart.remove(), 4000);

            }, i * 80);

        }

        // Show letter after box opens
        setTimeout(() => {
            letterOverlay.classList.add("show");
        }, 1100);

    });

    // CLOSE LETTER
    closeLetter.addEventListener("click", function () {
        letterOverlay.classList.remove("show");
    });

    // CLOSE WHEN CLICKING OUTSIDE
    letterOverlay.addEventListener("click", function (e) {

        if (e.target === letterOverlay) {
            letterOverlay.classList.remove("show");
        }

    });

});

// ==========================
// 19 REASONS FOR MOKA
// ==========================

document.addEventListener("DOMContentLoaded", function () {

    const reasons = [
        {
            title: "Your Beautiful Heart",
            text: "عشان قلبك جميل وبيخلي كل اللي حواليكي يحسوا بالراحة والأمان."
        },
        {
            title: "Your Kindness",
            text: "عشان طيبتك من الحاجات اللي بتخليني ممتنة إنك دخلتي حياتي."
        },
        {
            title: "Your Smile",
            text: "عشان ضحكتك لوحدها قادرة تغيّر مود يوم كامل."
        },
        {
            title: "Your Support",
            text: "عشان كنتي دايماً جنبي وبتشجعيني أكمل حلمي."
        },
        {
            title: "Your Presence",
            text: "عشان وجودك بيخلي أصعب الأيام أخف وأجمل."
        },
        {
            title: "Our Memories",
            text: "عشان كل ذكرى بينا ليها مكان خاص جداً في قلبي."
        },
        {
            title: "Your Strength",
            text: "عشان إنتِ أقوى مما تتخيلي، وأنا مؤمنة بيكي جداً."
        },
        {
            title: "Your Humor",
            text: "عشان هزارنا وكواليسنا من أكتر الحاجات اللي بتفرحني."
        },
        {
            title: "Your Dreams",
            text: "عشان بحب أشوفك بتحلمي وبتسعي وبتقربي من كل حاجة نفسك فيها."
        },
        {
            title: "Your Honesty",
            text: "عشان بحس إن كلامك طالع من قلبك، وده شيء نادر وجميل."
        },
        {
            title: "Your Understanding",
            text: "عشان ساعات بتفهميني من غير ما أحتاج أشرح كتير."
        },
        {
            title: "Your Energy",
            text: "عشان وجودك بيضيف للحياة طاقة حلوة ومختلفة."
        },
        {
            title: "Your Loyalty",
            text: "عشان وجودك وسندك بيخلوني أحس إني مش لوحدي."
        },
        {
            title: "Our Little Talks",
            text: "عشان حتى أبسط محادثة بينا ممكن تبقى أحلى جزء في يومي."
        },
        {
            title: "Your Ambition",
            text: "عشان عندك أحلام تستاهلي توصليلها، وأنا فخورة بيكي."
        },
        {
            title: "Your Sweet Soul",
            text: "عشان روحك فيها حاجة مميزة صعب تتوصف بالكلام."
        },
        {
            title: "You're My Sister",
            text: "عشان إنتِ بالنسبالي مش مجرد صاحبة، إنتِ أخت اختارتها ليا الحياة."
        },
        {
            title: "Our Friendship",
            text: "عشان أربع شهور معاكي قدروا يعملوا ذكريات ومكانة كأننا نعرف بعض من سنين."
        },
        {
            title: "Simply YOU",
            text: "عشان كل الأسباب دي وغيرها كتير، بحبك يا موكا لمجرد إنك إنتِ. 💗"
        }
    ];

    const grid = document.getElementById("reasonsGrid");
    const popup = document.getElementById("reasonPopup");
    const closeBtn = document.getElementById("reasonClose");

    const number = document.getElementById("reasonNumber");
    const title = document.getElementById("reasonTitle");
    const text = document.getElementById("reasonText");
    const counter = document.getElementById("reasonsOpened");

    let openedReasons = new Set();

    reasons.forEach((reason, index) => {

        const button = document.createElement("button");

        button.className = "reason-heart";
        button.innerHTML = `💗<span>${index + 1}</span>`;

        button.addEventListener("click", function () {

            number.textContent =
                `Reason ${String(index + 1).padStart(2, "0")}`;

            title.textContent = reason.title;
            text.textContent = reason.text;

            popup.classList.add("show");

            openedReasons.add(index);
            button.classList.add("opened");

            counter.textContent = openedReasons.size;

        });

        grid.appendChild(button);

    });

    closeBtn.addEventListener("click", function () {
        popup.classList.remove("show");
    });

    popup.addEventListener("click", function (e) {
        if (e.target === popup) {
            popup.classList.remove("show");
        }
    });

});
// ==========================
// FRIENDSHIP TIMELINE
// ==========================

document.addEventListener("DOMContentLoaded", function () {

    const timelineItems =
        document.querySelectorAll(".timeline-item");

    const timelinePopup =
        document.getElementById("timelinePopup");

    const popupTitle =
        document.getElementById("timelinePopupTitle");

    const popupMessage =
        document.getElementById("timelinePopupMessage");

    const closePopup =
        document.getElementById("closeTimelinePopup");

    // Reveal timeline cards on scroll

    const timelineObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });

    // Open memory popup

    document.querySelectorAll(".timeline-btn").forEach(button => {

        button.addEventListener("click", function () {

            popupTitle.textContent =
                this.dataset.title;

            popupMessage.textContent =
                this.dataset.message;

            timelinePopup.classList.add("show");

        });

    });

    // Close popup

    closePopup.addEventListener("click", function () {

        timelinePopup.classList.remove("show");

    });

    timelinePopup.addEventListener("click", function (e) {

        if (e.target === timelinePopup) {

            timelinePopup.classList.remove("show");

        }

    });

});
// ==========================
// MOKA VOICE MESSAGE
// ==========================

document.addEventListener("DOMContentLoaded", function () {

    const audio = document.getElementById("mokaAudio");
    const playBtn = document.getElementById("voicePlayBtn");
    const vinyl = document.getElementById("vinylRecord");
    const waves = document.getElementById("soundWaves");
    const status = document.getElementById("voiceStatus");

    function updatePlayingState(playing) {

        vinyl.classList.toggle("playing", playing);
        waves.classList.toggle("playing", playing);

        playBtn.textContent = playing
            ? "❚❚ Pause My Message"
            : "▶ Play My Message";

        status.textContent = playing
            ? "Listen with all your heart... 💗"
            : "A little surprise waiting for you...";
    }

    playBtn.addEventListener("click", function () {

        if (audio.paused) {

            audio.play().catch(() => {
                status.textContent =
                    "Couldn't play the recording. Check the audio file.";
            });

        } else {

            audio.pause();

        }

    });

    audio.addEventListener("play", function () {
        updatePlayingState(true);
    });

    audio.addEventListener("pause", function () {
        updatePlayingState(false);
    });

    audio.addEventListener("ended", function () {
        updatePlayingState(false);
        status.textContent = "Sending you the biggest hug! 💕";
    });

    audio.addEventListener("error", function () {
        updatePlayingState(false);
        status.textContent =
            "Add your voice recording to Moka_Memories to play it 💗";
    });

});