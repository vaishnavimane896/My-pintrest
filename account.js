const api_key = "pRcB_Mc8Momt56e2WfZQVcY2uBIo_gPJP_1YN5Sb1Es";

window.addEventListener("DOMContentLoaded", async () => {

    //fisrt section
    const boardGrid = document.querySelector(".suggestions-grid");
    const res1 = await fetch(`https://api.unsplash.com/search/photos?query=saree&per_page=12&client_id=${api_key}`);
    const data1 = await res1.json();
    boardGrid.innerHTML = data1.results.map(
        img => `
        <div class="board-card">
            <img src="${img.urls.small}" alt="${img.alt_description || "Image"}">
            <div class="card-info">
                <p>${img.alt_description || "Photo by " + img.user.name}</p>
                <span>18 Pins</span>
                <button class="create-btn">Create</button>
            </div>
        </div>`
    ).join("");
    // second section 
    const pinGrid = document.querySelector(".pin-grid");
    const res2 = await fetch(`https://api.unsplash.com/search/photos?query=saree&per_page=12&client_id=${api_key}`);
    const data2 = await res2.json();
    pinGrid.innerHTML = data2.results.map(
        img => `
        <div class="card">
            <img src="${img.urls.small}" alt="${img.alt_description || "Photo"}">
            <p>${img.alt_description || "Photo by " + img.user.name}</p>
        </div>`
    ).join("");
});