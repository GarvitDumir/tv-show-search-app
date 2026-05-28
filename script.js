const searchBtn = document.querySelector("#searchBtn");
const searchInput = document.querySelector("#searchInput");
const results = document.querySelector("#results");

searchBtn.addEventListener("click", async () => {

    const query = searchInput.value;

    if (query === "") {
        alert("Please enter a show name");
        return;
    }

    const url = `https://api.tvmaze.com/search/shows?q=${query}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        showData(data);

    } catch (error) {
        console.log("Error:", error);
    }
});

function showData(shows) {

    results.innerHTML = "";

    for (let item of shows) {

        const show = item.show;

        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <img src="${show.image ? show.image.medium : ''}" />
            <h2>${show.name}</h2>
            <p><b>Rating:</b> ${show.rating.average || "No Rating"}</p>
           
        `;

        results.appendChild(div);
    }
}