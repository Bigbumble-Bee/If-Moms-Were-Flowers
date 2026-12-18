
/* =========================================
   IF MOMS WERE FLOWERS
   THE LITTLE THINGS WE KEEP
========================================= */

const memories = [
  { image: "image6.jpeg", caption: "A little piece of forever." },
  { image: "image7.jpeg", caption: "One of my favorite days." },
  { image: "image8.jpeg", caption: "Just us, being us." },
  { image: "image9.jpeg", caption: "A moment worth keeping." },
  { image: "image10.jpeg", caption: "My favorite kind of company." },
  { image: "image11.jpeg", caption: "A memory I treasure." },
  { image: "image12.jpeg", caption: "Another chapter of us." },
  { image: "image13.jpeg", caption: "The little things." },
  { image: "image14.jpeg", caption: "Together, as always." },
  { image: "image15.jpeg", caption: "A day to remember." },
  { image: "image16.jpeg", caption: "My forever person." },
  { image: "image17.jpeg", caption: "A little happiness." },
  { image: "image18.jpeg", caption: "Through every season." },
  { image: "image19.jpeg", caption: "More memories, please." },
  { image: "image20.jpeg", caption: "A favorite little moment." },
  { image: "Images-for-mom.jpg", caption: "I'd choose you every time." }
];

const pageTitles = [
  "The Beginning",
  "The Little Adventures",
  "Always & Forever"
];

const photosPerPage = 6;
const totalPages = Math.ceil(memories.length / photosPerPage);

let currentPage = 0;
let currentPhoto = 0;

const photoGrid = document.getElementById("photoGrid");
const albumPage = document.getElementById("albumPage");
const pageTitle = document.getElementById("pageTitle");
const pageCounter = document.getElementById("pageCounter");
const pageIndicator = document.getElementById("pageIndicator");

const previousPage = document.getElementById("previousPage");
const nextPage = document.getElementById("nextPage");
const beginAlbum = document.getElementById("beginAlbum");

const photoViewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCaption = document.getElementById("viewerCaption");
const viewerCounter = document.getElementById("viewerCounter");

const closeViewer = document.getElementById("closeViewer");
const viewerPrevious = document.getElementById("viewerPrevious");
const viewerNext = document.getElementById("viewerNext");


// CREATE PHOTO CARDS

function createPhotoCard(memory, index) {
  const card = document.createElement("button");

  card.className = "memory-card";
  card.type = "button";
  card.setAttribute("aria-label", `View memory ${index + 1}`);

  const photo = document.createElement("img");
  photo.className = "memory-photo";
  photo.src = `images/${memory.image}`;
  photo.alt = memory.caption;
  photo.loading = "lazy";

  photo.onerror = () => {
    photo.alt = "Photograph could not be loaded: " + memory.image;
    photo.style.background = "#eadbd0";
  };

  const caption = document.createElement("span");
  caption.className = "memory-caption";
  caption.textContent = memory.caption;

  const number = document.createElement("span");
  number.className = "memory-number";
  number.textContent =
    `Memory No. ${String(index + 1).padStart(2, "0")}`;

  card.append(photo, caption, number);

  card.addEventListener("click", () => openViewer(index));

  return card;
}


// DISPLAY ALBUM PAGE

function renderPage() {
  photoGrid.replaceChildren();

  const start = currentPage * photosPerPage;
  const end = Math.min(start + photosPerPage, memories.length);

  for (let i = start; i < end; i++) {
    photoGrid.appendChild(createPhotoCard(memories[i], i));
  }

  pageTitle.textContent = pageTitles[currentPage] || "Our Memories";

  const romanNumbers = ["I", "II", "III"];

  pageCounter.textContent =
    `PAGE ${romanNumbers[currentPage]} OF ${romanNumbers[totalPages - 1]}`;

  pageIndicator.textContent =
    `${currentPage + 1} / ${totalPages}`;

  previousPage.disabled = currentPage === 0;
  nextPage.disabled = currentPage === totalPages - 1;
}


// TURN PAGES

function turnPage(direction) {
  const next = currentPage + direction;

  if (next < 0 || next >= totalPages) return;

  albumPage.classList.add("turning");

  setTimeout(() => {
    currentPage = next;
    renderPage();

    albumPage.classList.remove("turning");

    document.getElementById("album").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 250);
}

previousPage.addEventListener("click", () => turnPage(-1));
nextPage.addEventListener("click", () => turnPage(1));


// OPEN PHOTO VIEWER

function openViewer(index) {
  currentPhoto = index;
  updateViewer();

  photoViewer.classList.add("open");
  photoViewer.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

function updateViewer() {
  const memory = memories[currentPhoto];

  viewerImage.src = `images/${memory.image}`;
  viewerImage.alt = memory.caption;

  viewerCaption.textContent = memory.caption;

  viewerCounter.textContent =
    `Memory ${currentPhoto + 1} of ${memories.length}`;
}


// CLOSE PHOTO VIEWER

function hideViewer() {
  photoViewer.classList.remove("open");
  photoViewer.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

closeViewer.addEventListener("click", hideViewer);


// VIEWER NAVIGATION

function changeViewerPhoto(direction) {
  currentPhoto += direction;

  if (currentPhoto < 0) {
    currentPhoto = memories.length - 1;
  }

  if (currentPhoto >= memories.length) {
    currentPhoto = 0;
  }

  updateViewer();
}

viewerPrevious.addEventListener("click", () => changeViewerPhoto(-1));
viewerNext.addEventListener("click", () => changeViewerPhoto(1));


// KEYBOARD CONTROLS

document.addEventListener("keydown", (event) => {
  if (!photoViewer.classList.contains("open")) return;

  if (event.key === "Escape") hideViewer();
  if (event.key === "ArrowLeft") changeViewerPhoto(-1);
  if (event.key === "ArrowRight") changeViewerPhoto(1);
});


// START ALBUM

beginAlbum.addEventListener("click", () => {
  document.getElementById("album").scrollIntoView({
    behavior: "smooth"
  });
});


// INITIALIZE

renderPage();
