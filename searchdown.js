const api_key = "pRcB_Mc8Momt56e2WfZQVcY2uBIo_gPJP_1YN5Sb1Es";

async function loadImages(query = "saree") {
  const gallery = document.querySelector(".gallery");

  const res = await fetch(
   ` https://api.unsplash.com/search/photos?query=${query}&per_page=12&client_id=${api_key}
  `
);

  const data = await res.json();
  console.log(data);
  gallery.innerHTML = data.results
    .map(
      img => `
      <div class="card">
        <img src="${img.urls.small}" alt="${img.alt_description || "image"}">
        <h2 class="more">${img.user.name}
            <span><i class="ri-more-line"></i></span>
        </h2>
      </div>`
    )
    .join("");
}

loadImages();

document.querySelector(".search-bar input").addEventListener("keyup", (e) => {
  if (e.key === "Enter") loadImages(e.target.value);
});