const api_key = "pRcB_Mc8Momt56e2WfZQVcY2uBIo_gPJP_1YN5Sb1Es";

window.addEventListener("DOMContentLoaded", async () => {
  const gallery = document.querySelector(".gallery");
  
    const res = await fetch(`https://api.unsplash.com/photos/random?count=15&client_id=${api_key}`);
    const data = await res.json();
    console.log(data);
    gallery.innerHTML = data.map(img => `
  <div class="card" onclick='openDetails(${JSON.stringify(img)})'>
    <img src="${img.urls.small}" alt="${img.alt_description || 'Unsplash image'}">
    <p>${img.alt_description || 'Photo by ' + img.user.name}</p>
  </div>
`).join("");

});

function openDetails(imageData) {
  localStorage.setItem("selectedImage", JSON.stringify(imageData));
  window.location.href = "recommendation.html";
}
