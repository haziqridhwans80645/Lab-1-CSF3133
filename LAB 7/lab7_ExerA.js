// Automatic slideshow
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) {
        return;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer registration progress bar
let progress = 0;
const bar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");

function updateProgressUI() {
    bar.style.width = `${progress}%`;
    if (progress >= 100) {
        progressText.textContent = "100% — Registration full!";
        joinBtn.disabled = true;
    } else {
        progressText.textContent = `${progress}%`;
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress = Math.min(100, progress + 10);
        updateProgressUI();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgressUI();
});

updateProgressUI();

// Independent collapsible FAQ panels
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = btn.nextElementSibling;
        if (!panel || !panel.classList.contains("content")) {
            return;
        }

        const isOpen = panel.style.display === "block";
        panel.style.display = isOpen ? "none" : "block";
    });
});
