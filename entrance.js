
/* =========================================
   IF MOMS WERE FLOWERS
   SECRET INVITATION ENTRANCE
========================================= */

// Temporary phrase.
// We will replace this when we create the scavenger hunt.
const SECRET_PHRASE = "everytime";

const entranceScreen = document.getElementById("entranceScreen");
const entranceForm = document.getElementById("entranceForm");
const secretPhrase = document.getElementById("secretPhrase");
const entranceError = document.getElementById("entranceError");
const mainWebsite = document.getElementById("mainWebsite");

entranceForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const enteredPhrase = secretPhrase.value
    .trim()
    .toLowerCase();

  const correctPhrase = SECRET_PHRASE
    .trim()
    .toLowerCase();

  // Check the phrase.
  if (enteredPhrase === correctPhrase) {
    openGarden();
  } else {
    showError();
  }
});

function showError() {
  entranceError.classList.add("visible");

  secretPhrase.setAttribute("aria-invalid", "true");
  secretPhrase.focus();

  // Clear the incorrect attempt.
  secretPhrase.value = "";
}

function openGarden() {
  // Remove any previous error.
  entranceError.classList.remove("visible");
  secretPhrase.removeAttribute("aria-invalid");

  // Reveal the website underneath the invitation.
  mainWebsite.hidden = false;

  // Allow the browser to prepare the fade-in.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      mainWebsite.classList.add("visible");
      entranceScreen.classList.add("leaving");
    });
  });

  // Remove the entrance after its fade-out.
  setTimeout(() => {
    entranceScreen.remove();
  }, 1200);

  // Start the website at the top.
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
