/* ============================================
   REGISTRATION FORM - PASSWORD VALIDATION
   ============================================ */
const form = document.querySelector("form");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");
const submitButton = form?.querySelector("#Registrace");

/**
 * Ověřuje že obě pole jsou stejná a nejspu prázdná
 * -  Hesla se shodují = zelená
 * -  Hesla se neshodují = červená + vypnutí tlačítka
 */

const validatePasswords = () => {
  if (password.value === confirmPassword.value && password.value !== "") {
    password.style.borderColor = "green";
    confirmPassword.style.borderColor = "green";
    submitButton.disabled = false;
    submitButton.style.backgroundColor = "rgb(214, 28, 28)";
  } else {
    password.style.borderColor = "red";
    confirmPassword.style.borderColor = "red";
    submitButton.disabled = true;
    submitButton.style.backgroundColor = "Grey";
  }
};

// Spouští validaci pokud obě pole jsou plná

if (password && confirmPassword) {
  submitButton && (submitButton.disabled = true);
  password.addEventListener("input", validatePasswords);
  confirmPassword.addEventListener("input", validatePasswords);
}

/* ============================================
   BACK TO TOP BUTTON
   ============================================ */
const backToTopButton = document.querySelector(".scroll-top");
if (backToTopButton) {
  backToTopButton.style.display = "none";
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  // Show/hide button na základě scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      backToTopButton.style.display = "flex";
    } else {
      backToTopButton.style.display = "none";
    }
  });
}

/* ============================================
   TV SHOW SEARCH - TVMaze API Integration
   ============================================ */

const url = "https://api.tvmaze.com/search/shows?q=";
const select = document.querySelector("#movies");
const result = document.querySelector("#result");

/**
 * Vytváří kartu filmu s obrázkem
 * @param {string} imageUrl - URL obrázku
 * @param {string} showName - Jméno filmu/seriálu (pro případ neúspěčného načtení)
 * @returns {HTMLDivElement} - div do kterého vkládáme obrázek
 */

const addMovieToWebsite = (imageUrl, showName) => {
  const div = document.createElement("div");
  div.classList.add("movie-card");
  const img = document.createElement("img");
  img.src = imageUrl;
  img.alt = showName || "Show poster";
  div.append(img);
  return div;
};

/**
 * Renders TV show results to the page / Načtení výsledku na stránku
 * Clears previous results and creates cards for each show with an image / odstraní předchozí výsledky
 */
const renderShows = (data) => {
  if (!result) return;
  result.textContent = "";
  data.forEach((item) => {
    const show = item.show;
    const imageUrl = show.image?.medium || show.image?.original;
    if (imageUrl) {
      const card = addMovieToWebsite(imageUrl, show.name);
      result.append(card);
    }
  });
};

/**
 * Sběr dat z API
 * @param {string} query - Search query for TV shows
 */

const fetchShows = (query) => {
  if (!query) return;
  fetch(url + encodeURIComponent(query)) //EncodeURIComponent - převod speciálních znaků na URL bezpečný formát
    .then((res) => res.json())
    .then(renderShows)
    .catch((err) => {
      if (result) result.textContent = "Nepodařilo se načíst data.";
      console.error(err);
    });
};

// inicializace hledání na základě změny v select

if (select) {
  select.addEventListener("change", () => fetchShows(select.value));
  if (select.value) fetchShows(select.value);
}
