// Coach contact button interaction
const contactBtn = document.getElementById("contactBtn");
const contactInfo = document.getElementById("contactInfo");

contactBtn.addEventListener("click", function () {
  contactInfo.textContent = "Email Coach Amirul at kampusfit@umt.edu.my or visit Sports Complex Desk 2.";
});

// Form completion progress bar (25% per filled required field)
const fields = document.querySelectorAll(".track-field");
const formBar = document.getElementById("formBar");
const formStatus = document.getElementById("formStatus");
const membershipForm = document.getElementById("membershipForm");

function updateFormProgress() {
  let filledCount = 0;

  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percent = Math.round((filledCount / fields.length) * 100);
  formBar.style.width = percent + "%";
  formBar.textContent = percent + "%";

  if (percent === 100) {
    formStatus.textContent = "100% - Ready to submit!";
  } else {
    formStatus.textContent = percent + "% completed";
  }
}

fields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Membership form submitted! Ready for processing.");
});
