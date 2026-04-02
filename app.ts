export {};

type Song = {
  id: number;
  title: string;
  artist: string;
  album: string;
  genre: string;
  duration: number;
  favorite: boolean;
  playCount: number;
  src: string;
};

type Playlist = {
  name: string;
  createdDate: Date;
  songs: Song[];
  songCount: number;
};

let songs: Song[] = [
  { id: 1, title: "Arabic Kuthu", artist: "Anirudh", album: "Beast", genre: "Pop", duration: 4, favorite: false, playCount: 0, src: "songs/song1.mp3" },
  { id: 2, title: "Munbe Vaa", artist: "AR Rahman", album: "Sillunu Oru Kadhal", genre: "Melody", duration: 5, favorite: false, playCount: 0, src: "songs/song2.mp3" },
  { id: 3, title: "Why This Kolaveri", artist: "Anirudh", album: "3", genre: "Rock", duration: 4, favorite: false, playCount: 0, src: "songs/song3.mp3" }
];

let filteredSongs = [...songs];
let recentPlayed: [Song?, Song?, Song?, Song?, Song?] = [];

// Display Songs
function displaySongs(list: Song[]) {
  const container = document.getElementById("playlist")!;
  container.innerHTML = "";

  list.forEach(song => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img />
      <h3>${song.title}</h3>
      <p>${song.artist}</p>
      <p>${song.album}</p>
      <p>${song.duration} min</p>
    `;

    div.onclick = () => playSong(song);
    container.appendChild(div);
  });
}

// Play Song
function playSong(song: Song) {
  const audio = document.getElementById("audioPlayer") as HTMLAudioElement;

  audio.src = song.src;
  audio.play();

  document.getElementById("nowPlaying")!.innerText =
    `${song.title} - ${song.artist}`;

  song.playCount++;

  recentPlayed.unshift(song);
  if (recentPlayed.length > 5) recentPlayed.pop();

  updateRecent();
}

// Update Recently Played
function updateRecent() {
  const list = document.getElementById("recent")!;
  list.innerHTML = "";

  recentPlayed.forEach(song => {
    if (song) {
      const li = document.createElement("li");
      li.innerText = song.title;
      list.appendChild(li);
    }
  });
}

// Filter by Genre
function filterByGenre(genre: string) {
  filteredSongs = genre === "All"
    ? songs
    : songs.filter(s => s.genre === genre);

  displaySongs(filteredSongs);
}

// Filter by Artist
function filterByArtist(artist: string) {
  filteredSongs = artist === "All"
    ? songs
    : songs.filter(s => s.artist === artist);

  displaySongs(filteredSongs);
}

// Sort using keyof
function sortBy(key: keyof Song) {
  filteredSongs.sort((a, b) => {
    if (a[key] < b[key]) return -1;
    if (a[key] > b[key]) return 1;
    return 0;
  });

  displaySongs(filteredSongs);
}

// Search
document.getElementById("search")!.addEventListener("input", (e: any) => {
  const value = e.target.value.toLowerCase();

  const result = songs.filter(s =>
    s.title.toLowerCase().includes(value)
  );

  displaySongs(result);
});

// Initialize Filters
function initFilters() {
  const genres = [...new Set(songs.map(s => s.genre))];
  const artists = [...new Set(songs.map(s => s.artist))];

  const genreSelect = document.getElementById("genreFilter")!;
  const artistSelect = document.getElementById("artistFilter")!;

  genres.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.text = g;
    genreSelect.appendChild(opt);
  });

  artists.forEach(a => {
    const opt = document.createElement("option");
    opt.value = a;
    opt.text = a;
    artistSelect.appendChild(opt);
  });

  genreSelect.onchange = (e: any) => filterByGenre(e.target.value);
  artistSelect.onchange = (e: any) => filterByArtist(e.target.value);
}

// Start App
initFilters();
displaySongs(songs);