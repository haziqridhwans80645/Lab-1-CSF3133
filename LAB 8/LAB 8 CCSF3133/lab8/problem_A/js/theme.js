// 1. Dynamic footer year
const yearEl = document.getElementById("year");
if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}

// 2. Collapse mobile navbar after tapping a nav link
const collapseEl = document.getElementById("resortNav");
const navLinks = document.querySelectorAll("#resortNav .nav-link");
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (collapseEl && collapseEl.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(collapseEl);
            bsCollapse.hide();
        }
    });
});

// 3. Pre-select room when clicking a card's Book button or modal offer CTA
const roomSelect = document.getElementById("roomType");
document.querySelectorAll(".select-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const roomName = btn.getAttribute("data-room");
        if (roomSelect && roomName) {
            roomSelect.value = roomName;
        }
    });
});

const claimOfferBtn = document.getElementById("claimOfferBtn");
if (claimOfferBtn) {
    claimOfferBtn.addEventListener("click", () => {
        if (roomSelect) {
            roomSelect.value = "Sea View Deluxe";
        }
    });
}

// 4. Bootstrap form validation + confirmation alert
const bookingForm = document.getElementById("bookingForm");
const enquiryAlert = document.getElementById("enquiryAlert");

if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!bookingForm.checkValidity()) {
            bookingForm.classList.add("was-validated");
            return;
        }

        bookingForm.classList.add("was-validated");
        if (enquiryAlert) {
            enquiryAlert.classList.remove("d-none");
            enquiryAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    });
}
