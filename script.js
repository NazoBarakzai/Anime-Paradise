document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const animeCards = document.querySelectorAll(".anime-card");

  // 🔍 Search Function
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();

    animeCards.forEach(card => {
      const title = card.querySelector("h2").textContent.toLowerCase();
      card.classList.toggle("hidden", !title.includes(query));
    });
  });

  // ❤️ Favorites System
  animeCards.forEach(card => {
    const title = card.querySelector("h2").textContent;
    const img = card.querySelector("img").getAttribute("src");

    const heart = document.createElement("button");
    heart.classList.add("heart-btn");
    heart.innerHTML = "♥";

    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    if (favorites.some(fav => fav.title === title)) {
      heart.classList.add("active");
    }

    heart.addEventListener("click", () => {
      let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

      if (heart.classList.contains("active")) {
        heart.classList.remove("active");
        favorites = favorites.filter(fav => fav.title !== title);
      } else {
        heart.classList.add("active");
        favorites.push({ title, img });
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
    });

    card.appendChild(heart);
  });
});