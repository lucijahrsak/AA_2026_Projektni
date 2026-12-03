
let albums = [];

fetch("../data/albumi.json")
    .then(response => response.json())
    .then(data => {
        albums = data;
        loadFiveFrontAlbums();
    });


function loadFiveFrontAlbums() {

    const indexes = getFiveRandomNumbers();
    const container = document.getElementById("frontAlbums");

    container.innerHTML = "";

    indexes.forEach(index => {

        const album = albums[index];

        container.innerHTML += `
            <a href="albumTab.html?id=${album.id}" class="albumTabLink">
                <div class="albumBlock">

                    <div class="albumCover">
                        <img src="${album.image}" alt="${album.albumName}">
                    </div>
                  

                    <div class="artist">
                        <h3>${album.artist}</h3>
                    </div>

                      <hr> 

                    <div class="albumName">
                        <h3>${album.albumName}</h3>
                    </div>

                    <div class="year">
                        <h4>${album.releaseDate.substring(0, 4)}</h4>
                    </div>

                </div>
            </a>
        `;
    });
}


function getFiveRandomNumbers() {

    const numbers = new Set();

    while (numbers.size < Math.min(5, albums.length)) {
        numbers.add(Math.floor(Math.random() * albums.length));
    }

    return [...numbers];
}
