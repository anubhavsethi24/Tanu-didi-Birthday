// ====== UTILITIES ======
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

// ====== INTRO / NAME HANDLING ======
const introScreen = $("#intro-screen");
const startBtn = $("#start-btn");
const nameInput = $("#name-input");
const sisterNameSpan = $("#sister-name");
const mainContent = $("#main-content");

startBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    if (name) {
        sisterNameSpan.textContent = name;
    }
    introScreen.classList.remove("visible");
    mainContent.classList.remove("hidden");
    triggerConfetti(180);
    showToast("Welcome to your birthday site! 🎉");
});

// Allow Enter key to start
nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        startBtn.click();
    }
});

// ====== WISHES CAROUSEL ======
const wishes = [
    "You deserve all the happiness, snacks, and naps in the world today.",
    "Thank you for being my built-in best friend and partner in crime.",
    "I’m always going to be in your corner, cheering louder than anyone.",
    "You are stronger, kinder, and more brilliant than you realize.",
    "May this year surprise you in all the best ways."
];

let currentWishIndex = 0;
const wishText = $("#wish-text");
const prevWishBtn = $("#prev-wish");
const nextWishBtn = $("#next-wish");

function renderWish() {
    wishText.textContent = wishes[currentWishIndex];
}
renderWish();

prevWishBtn.addEventListener("click", () => {
    currentWishIndex = (currentWishIndex - 1 + wishes.length) % wishes.length;
    renderWish();
});

nextWishBtn.addEventListener("click", () => {
    currentWishIndex = (currentWishIndex + 1) % wishes.length;
    renderWish();
});

// ====== GIFTS ======
const giftBoxes = $$(".gift-box");
const giftMessage = $("#gift-message");

giftBoxes.forEach((box) => {
    box.addEventListener("click", () => {
        const message = box.getAttribute("data-message");
        giftMessage.textContent = message;
        triggerConfetti(80);
        showToast("Gift unlocked 🎁");
    });
});

// ====== QUIZ ======
const quizOptions = $$(".quiz-option");
const quizResult = $("#quiz-result");

quizOptions.forEach((option) => {
    option.addEventListener("click", () => {
        quizOptions.forEach((o) => {
            o.classList.remove("correct", "wrong");
        });

        const isCorrect = option.dataset.correct === "true";
        if (isCorrect) {
            option.classList.add("correct");
            quizResult.textContent = "Of course I know you that well. 😎";
        } else {
            option.classList.add("wrong");
            quizResult.textContent = "Okay maybe I guessed, don’t be mad. 😅";
        }
        triggerConfetti(isCorrect ? 120 : 40);
    });
});

// ====== COMPLIMENT GENERATOR ======
const compliments = [
    "You make everything instantly more fun just by being there.",
    "Your smile could power an entire city (minimum).",
    "You’re the perfect mix of chaos and kindness.",
    "You’re way more capable than you give yourself credit for.",
    "If awesomeness was a person, it would 100% be you."
];

const complimentBtn = $("#compliment-btn");
const complimentText = $("#compliment-text");

complimentBtn.addEventListener("click", () => {
    const random = compliments[Math.floor(Math.random() * compliments.length)];
    complimentText.textContent = random;
    triggerConfetti(60);
});

// ====== COUNTDOWN TO NEXT BIRTHDAY ======
// Change this to your sister's birth month and day
const birthMonth = 2; // June is 6, Jan is 1, etc.
const birthDay = 14;

const countdownDisplay = $("#countdown-display");

function updateCountdown() {
    const now = new Date();
    let year = now.getFullYear();
    let nextBirthday = new Date(year, birthMonth - 1, birthDay);

    if (nextBirthday < now) {
        nextBirthday = new Date(year + 1, birthMonth - 1, birthDay);
    }

    const diff = nextBirthday - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    countdownDisplay.textContent = `${days} days, ${hours} hours, ${minutes} minutes`;
}

updateCountdown();
setInterval(updateCountdown, 60000);

// ====== CONFETTI CANVAS ======
const canvas = document.getElementById("confetti-canvas");
const ctx = canvas.getContext("2d");
let confettiPieces = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function randomColor() {
    const colors = ["#f97316", "#fb7185", "#22c55e", "#38bdf8", "#eab308"];
    return colors[Math.floor(Math.random() * colors.length)];
}

function createConfettiPiece() {
    return {
        x: Math.random() * canvas.width,
        y: -10,
        size: 6 + Math.random() * 6,
        speedY: 2 + Math.random() * 4,
        speedX: -2 + Math.random() * 4,
        color: randomColor(),
        rotation: Math.random() * 360,
        rotationSpeed: -5 + Math.random() * 10
    };
}

function triggerConfetti(count = 100) {
    for (let i = 0; i < count; i++) {
        confettiPieces.push(createConfettiPiece());
    }
}

function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
    });

    confettiPieces = confettiPieces.filter((p) => p.y < canvas.height + 20);
    requestAnimationFrame(updateConfetti);
}
updateConfetti();

// Hero surprise button
const heroSurpriseBtn = $("#hero-surprise-btn");
heroSurpriseBtn.addEventListener("click", () => {
    triggerConfetti(150);
    showToast("You’re loved more than you know. 💜");
});

// Final confetti button
const finalConfettiBtn = $("#final-confetti-btn");
finalConfettiBtn.addEventListener("click", () => {
    triggerConfetti(220);
    showToast("Happy Birthday Tanu Didi 🎂");
});

// ====== MUSIC TOGGLE ======
const music = $("#bg-music");
const musicToggle = $("#music-toggle");
let isMusicPlaying = false;

musicToggle.addEventListener("click", () => {
    // check if there is at least one source child
    if (!music.querySelector("source")) {
        showToast("Add your favorite song in the audio tag first 🎵");
        return;
    }

    if (isMusicPlaying) {
        music.pause();
        isMusicPlaying = false;
        musicToggle.textContent = "🎵";
    } else {
        music.play().catch(() => {
            showToast("Browser blocked autoplay, try clicking again.");
        });
        isMusicPlaying = true;
        musicToggle.textContent = "⏸";
    }
});

