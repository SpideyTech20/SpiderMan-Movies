async function fetchMovies() {

    const grid = document.getElementById("movies-grid");

    try {

        const response = await fetch(
            "https://imdb.iamidiotareyoutoo.com/search?q=Spiderman"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch movies.");
        }

        const data = await response.json();

        console.log(data);

        const movies = data.description;

        grid.innerHTML = "";

        movies.forEach(movie => {

            const card = document.createElement("div");

            card.className = "flip-card";

            card.innerHTML = `
                <div class="flip-card-inner">

                    <div class="flip-card-front">

                        <img
                            src="${movie["#IMG_POSTER"]}"
                            alt="${movie["#TITLE"]}"
                            onerror="this.src='https://placehold.co/300x450?text=No+Image'">

                        <h3>${movie["#TITLE"]}</h3>

                    </div>

                    <div class="flip-card-back">

                        <h2>${movie["#TITLE"]}</h2> 
                        
                        <p><strong>Year:</strong> ${movie["#YEAR"]}</p>
                        <p><strong>IMDb ID:</strong> ${movie["#IMDB_ID"]}</p>
                        <p><strong>rank:</strong> ${movie["#RANK"]}</p>
                        <p><strong>Actors:</strong> ${movie["#ACTORS"]}</p>
                        <p><strong>aka:</strong> ${movie["AKA"]}</p 
                        

                    </div>

                </div>
            `;

            card.addEventListener("click", () => {
                card.classList.toggle("flipped");
            });

            grid.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        grid.innerHTML = `<h2>${error.message}</h2>`;

    }

}

fetchMovies();