
// =================================
// ELEMENT HTML
// =================================

const passwordForm = document.getElementById("passwordForm");

const passwordPage = document.getElementById("passwordPage");
const welcomePage = document.getElementById("welcomePage");
const birthdayPage = document.getElementById("birthdayPage");
const memoriesPage = document.getElementById("memoriesPage");
const letterPage = document.getElementById("letterPage");
const giftPage = document.getElementById("giftPage");
const secretMessagePage = document.getElementById("secretMessagePage");
const finalSurprisePage = document.getElementById("finalSurprisePage");
const continueToGift = document.getElementById("continueToGift");
const openGiftBox = document.getElementById("openGiftBox");
const giftBox = document.getElementById("giftBox");
const giftInstruction = document.getElementById("giftInstruction");
const giftMessage = document.getElementById("giftMessage");
const continueToSecret = document.getElementById("continueToSecret");

// SECRET MESSAGE - STAR HUNT
const hiddenStars = document.querySelectorAll(".hidden-star");
const starProgress = document.getElementById("starProgress");
const secretMessage = document.getElementById("secretMessage");
const continueToFinal = document.getElementById("continueToFinal");


const passwordInput = document.getElementById("password");
const message = document.getElementById("message");

const continueButton = document.getElementById("continueButton");
const giftButton = document.getElementById("giftButton");
const openSpecialLetter = document.getElementById("openSpecialLetter");

const envelopeWrapper = document.getElementById("envelopeWrapper");
const openLetterButton = document.getElementById("openLetterButton");
const letterContent = document.getElementById("letterContent");
const backToMemories = document.getElementById("backToMemories");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const viewMemoriesAgain = document.getElementById("viewMemoriesAgain");
const backToPassword = document.getElementById("backToPassword");



// =================================
// NAVIGASI HALAMAN
// =================================

function showPage(page) {

    const pages = [
        passwordPage,
        welcomePage,
        birthdayPage,
        memoriesPage,
        letterPage,
        giftPage,
        secretMessagePage,
        finalSurprisePage
    ];

    pages.forEach(item => {
        if (item) item.hidden = true;
    });

    if (!page) return;

    page.hidden = false;
    page.classList.remove("page-enter");

    void page.offsetWidth;

    page.classList.add("page-enter");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==============================
// WELCOME TYPING ANIMATION
// ==============================

function startWelcomeTyping() {
    const title = document.getElementById("welcomeTitle");
    const subtitle = document.getElementById("welcomeSubtitle");

    const description = document.querySelector(".welcome-description");
    const footer = document.querySelector(".welcome-footer");
    const continueBtn = document.getElementById("continueButton");

    if (!title || !subtitle) return;

    // Reset animasi
    [description, footer, continueBtn].forEach(element => {
        if (element) {
            element.classList.remove("show-reveal");
        }
    });

    const messages = [
        {
            element: title,
            text: "Alloww Sayangg"
        },
        {
            element: subtitle,
            text: "Today is all about you."
        }
    ];

    messages.forEach(item => {
        item.element.textContent = "";
        item.element.style.width = "auto";
        item.element.classList.remove(
            "typing-active",
            "typing-done"
        );
        item.element.style.visibility = "visible";
    });

    function revealWelcomeExtras() {
        setTimeout(() => {
            if (description) {
                description.classList.add("show-reveal");
            }
        }, 400);

        setTimeout(() => {
            if (footer) {
                footer.classList.add("show-reveal");
            }
        }, 1200);

        setTimeout(() => {
            if (continueBtn) {
                continueBtn.classList.add("show-reveal");
            }
        }, 1900);
    }

    function typeText(index) {
        if (index >= messages.length) {
            revealWelcomeExtras();
            return;
        }

        const item = messages[index];
        let charIndex = 0;

        item.element.classList.add("typing-active");

        const typingInterval = setInterval(() => {
            item.element.textContent =
                item.text.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex >= item.text.length) {
                clearInterval(typingInterval);

                item.element.textContent = item.text;

                item.element.classList.remove("typing-active");
                item.element.classList.add("typing-done");

                item.element.style.width = "fit-content";

                setTimeout(() => {
                    typeText(index + 1);
                }, 500);
            }
        }, 100);
    }

    typeText(0);
}


// =================================
// MUSIC PLAYER
// =================================

function updateMusicButton() {

    if (!musicToggle || !backgroundMusic) return;

    musicToggle.textContent = backgroundMusic.paused
        ? "Putar Musik"
        : "Matikan Musik";
}

async function playMusic() {

    if (!backgroundMusic) return;

    try {
        await backgroundMusic.play();
        updateMusicButton();
    } catch (error) {
        console.log("Musik gagal diputar:", error);
    }
}

if (musicToggle && backgroundMusic) {

    musicToggle.addEventListener("click", function() {

        if (backgroundMusic.paused) {
            playMusic();
        } else {
            backgroundMusic.pause();
            updateMusicButton();
        }

    });

    backgroundMusic.addEventListener("play", updateMusicButton);
    backgroundMusic.addEventListener("pause", updateMusicButton);
}


// =================================
// PASSWORD
// =================================

if (passwordForm) {

    passwordForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const password = passwordInput.value.trim();

        if (password === "fizndyta") {

            message.textContent = "";

            if (musicToggle) {
                musicToggle.hidden = false;
            }

            if (backgroundMusic) {
                backgroundMusic.volume = 0.5;
                playMusic();
            }

            showPage(welcomePage);

            setTimeout(() => {
                startWelcomeTyping();
            }, 1200);} 
            else {

            message.textContent =
                "Password belum tepat. Coba lagi ya 💙";

            passwordInput.value = "";
            passwordInput.focus();

        }

    });

}


// =================================
// WELCOME -> BIRTHDAY
// =================================

if (continueButton) {
    continueButton.addEventListener("click", function() {
        showPage(birthdayPage);
    });
}


// =================================
// BIRTHDAY -> MEMORIES
// =================================

if (giftButton) {
    giftButton.addEventListener("click", function() {
        showPage(memoriesPage);
    });
}


// =================================
// MEMORIES -> LETTER
// =================================

if (openSpecialLetter) {
    openSpecialLetter.addEventListener("click", function() {
        showPage(letterPage);
    });
}


// =================================
// OPEN LETTER
// =================================

if (openLetterButton) {

    openLetterButton.addEventListener("click", function() {

        envelopeWrapper.classList.add("opened");

        openLetterButton.hidden = true;

        setTimeout(function() {

            letterContent.hidden = false;
            backToMemories.hidden = false;
            continueToGift.hidden = false;

        }, 700);

    });

}


// =================================
// BACK TO MEMORIES
// =================================

if (backToMemories) {

    backToMemories.addEventListener("click", function() {
        showPage(memoriesPage);
    });

}

// =================================
// LETTER -> GIFT BOX
// =================================

if (continueToGift) {

    continueToGift.addEventListener("click", function() {
        showPage(giftPage);
    });

}


// =================================
// FLOATING PARTICLES
// =================================

const particleContainer = document.createElement("div");

particleContainer.className = "floating-particles";

document.body.appendChild(particleContainer);

const particleSymbols = ["✦", "✧", "♡", "·"];

for (let i = 0; i < 30; i++) {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.textContent =
        particleSymbols[
            Math.floor(Math.random() * particleSymbols.length)
        ];

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (8 + Math.random() * 12) + "s";

    particle.style.animationDelay =
        (Math.random() * 15) + "s";

    particle.style.fontSize =
        (12 + Math.random() * 15) + "px";

    particleContainer.appendChild(particle);

}


// ==============================
// LOADING SCREEN
// ==============================

window.addEventListener("load", function() {
    const loadingScreen =
        document.getElementById("loadingScreen");

    if (loadingScreen) {
        setTimeout(function() {
            loadingScreen.classList.add("hide");
        }, 2500);
    }
});


/* ==============================
   MEMORY GALLERY LIGHTBOX
============================== */

const memoryLightbox = document.getElementById("memoryLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxTitle = document.getElementById("lightboxTitle");

const closeLightbox = document.getElementById("closeLightbox");
const prevMemory = document.getElementById("prevMemory");
const nextMemory = document.getElementById("nextMemory");

const memoryImages = document.querySelectorAll(".memory-card img.memory-photo");
let currentMemoryIndex = 0;
let previousBodyOverflow = "";


function updateLightbox() {
    const currentImage = memoryImages[currentMemoryIndex];
    const memoryCard = currentImage.closest(".memory-card");

    const caption = memoryCard.querySelector("p");
    const description = memoryCard.querySelector(".memory-description");

    lightboxImage.src = currentImage.src;
    lightboxImage.alt = currentImage.alt;

    // Ambil judul kenangan
    lightboxTitle.textContent = description
        ? description.dataset.title
        : "Our Memories 💙";

    // Ambil cerita kenangan
    lightboxCaption.textContent = description
        ? description.dataset.story
        : caption ? caption.textContent : "";

    // Nomor foto
    lightboxCounter.textContent =
        `${currentMemoryIndex + 1} / ${memoryImages.length}`;
}


function openMemory(index) {
    if (!memoryImages.length) return;

    currentMemoryIndex = index;
    updateLightbox();

    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    memoryLightbox.hidden = false;

    requestAnimationFrame(() => {
        memoryLightbox.classList.add("active");
    });
}

function closeMemoryLightbox() {
    memoryLightbox.classList.remove("active");
    document.body.style.overflow = previousBodyOverflow;

    setTimeout(() => {
        memoryLightbox.hidden = true;
        lightboxImage.src = "";
    }, 350);
}


let isTransitioning = false;

function changeMemory(direction) {
    if (isTransitioning || !memoryImages.length) return;

    isTransitioning = true;

    const lightboxContent =
        document.querySelector(".lightbox-content");

    lightboxContent.classList.add("transitioning");

    setTimeout(() => {
        currentMemoryIndex =
            (currentMemoryIndex + direction + memoryImages.length)
            % memoryImages.length;

        updateLightbox();

        requestAnimationFrame(() => {
            lightboxContent.classList.remove("transitioning");
        });

        setTimeout(() => {
            isTransitioning = false;
        }, 650);

    }, 350);
}

function showNextMemory() {
    changeMemory(1);
}

function showPreviousMemory() {
    changeMemory(-1);
}


// Klik foto untuk membuka lightbox
memoryImages.forEach((img, index) => {
    img.style.cursor = "zoom-in";

    img.addEventListener("click", () => {
        openMemory(index);
    });
});

// Tombol navigasi
closeLightbox.addEventListener("click", closeMemoryLightbox);
nextMemory.addEventListener("click", showNextMemory);
prevMemory.addEventListener("click", showPreviousMemory);

// Klik area gelap untuk menutup
memoryLightbox.addEventListener("click", (event) => {
    if (event.target === memoryLightbox) {
        closeMemoryLightbox();
    }
});

// Keyboard navigation
document.addEventListener("keydown", (event) => {
    if (memoryLightbox.hidden) return;

    if (event.key === "Escape") {
        closeMemoryLightbox();
    }

    if (event.key === "ArrowRight") {
        showNextMemory();
    }

    if (event.key === "ArrowLeft") {
        showPreviousMemory();
    }
});


// ==============================
// LIGHTBOX SWIPE GALLERY
// ==============================

let touchStartX = 0;
let touchEndX = 0;

const swipeArea = document.querySelector(".lightbox-content");

if (swipeArea) {

    swipeArea.addEventListener("touchstart", function(event) {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    swipeArea.addEventListener("touchend", function(event) {
        touchEndX = event.changedTouches[0].screenX;

        handleSwipe();
    }, { passive: true });

}

function handleSwipe() {
    const swipeDistance = touchEndX - touchStartX;

    // Abaikan geseran yang terlalu pendek
    if (Math.abs(swipeDistance) < 50) return;

    if (swipeDistance < 0) {
        // Geser ke kiri: foto berikutnya
        showNextMemory();
    } else {
        // Geser ke kanan: foto sebelumnya
        showPreviousMemory();
    }
}

// =================================
// SURPRISE GIFT BOX
// =================================

if (openGiftBox) {

    openGiftBox.addEventListener("click", function() {

        if (!giftBox || !giftMessage) return;

        // Animasi membuka kotak
        giftBox.classList.add("opened");

        // Sembunyikan instruksi dan tombol
        openGiftBox.hidden = true;

        if (giftInstruction) {
            giftInstruction.hidden = true;
        }

        // Tampilkan pesan setelah animasi
        setTimeout(function() {

            giftMessage.hidden = false;

            if (continueToSecret) {
                continueToSecret.hidden = false;
            }

        }, 1000);

    });

}


// =================================
// GIFT BOX -> SECRET MESSAGE
// =================================

if (continueToSecret) {

    continueToSecret.addEventListener("click", function() {

        showPage(secretMessagePage);

    });

}


/* =================================
   SECRET MESSAGE - STAR HUNT
================================= */

let foundStars = 0;

hiddenStars.forEach(function(star) {
    star.addEventListener("click", function() {

        // Cegah bintang dihitung dua kali
        if (star.classList.contains("found")) {
            return;
        }

        // Tandai bintang sudah ditemukan
        star.classList.add("found");
        star.disabled = true;

        foundStars++;

        // Update jumlah bintang
        starProgress.textContent =
            `Bintang ditemukan: ${foundStars} / 3`;

        // Jika semua bintang ditemukan
        if (foundStars === 3) {

            setTimeout(function() {
                secretMessage.hidden = false;
                continueToFinal.hidden = false;
            }, 700);

        }

    });
});

// MENUJU FINAL SURPRISE
if (continueToFinal) {
    continueToFinal.addEventListener("click", function() {
        showPage(finalSurprisePage);
    });
}

// LIHAT KENANGAN KEMBALI
if (viewMemoriesAgain) {
    viewMemoriesAgain.addEventListener("click", function() {
        showPage(memoriesPage);
    });
}

// KEMBALI KE HALAMAN PASSWORD
if (backToPassword) {
    backToPassword.addEventListener("click", function() {
        showPage(passwordPage);
    });
}