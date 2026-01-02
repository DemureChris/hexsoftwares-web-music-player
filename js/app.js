const searchInput = document.getElementById("search");
const resultsContainer = document.getElementById("results");

async function searchMusic() {
  const query = searchInput.value.trim();
  if (!query) return;

  resultsContainer.innerHTML = "Loading...";

  try {
    const response = await fetch(
      `https://itunes.apple.com/search?term=${query}&media=music&limit=10`
    );
    const data = await response.json();
    displayResults(data.results);
  } catch (error) {
    resultsContainer.innerHTML = "Error loading music.";
  }
}

function displayResults(songs) {
  resultsContainer.innerHTML = "";

  songs.forEach(song => {
    const card = document.createElement("div");
    card.classList.add("song-card");

    card.innerHTML = `
      <img src="${song.artworkUrl100}" alt="Album cover">
      <h3>${song.trackName}</h3>
      <p>${song.artistName}</p>
      <audio controls src="${song.previewUrl}"></audio>
    `;

    resultsContainer.appendChild(card);
  });
}
