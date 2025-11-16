const api_key = "pRcB_Mc8Momt56e2WfZQVcY2uBIo_gPJP_1YN5Sb1Es";

window.addEventListener("DOMContentLoaded", async () => {
  const gallery = document.querySelector(".explore-grid");
  
    const res = await fetch(`https://api.unsplash.com/photos/random?count=5&client_id=${api_key}`);
    const data = await res.json();
    console.log(data);
    gallery.innerHTML = data.map(img => `
      <div class="card">
        <img src="${img.urls.small}" alt="${img.alt_description || 'Unsplash image'}">
        <p>${img.alt_description || 'Photo by ' + img.user.name}</p>
      </div>
    `).join("");
});