const songs = [
  { id: 1, title: 'Va Va Ennuyirey', artist: 'Sathya Narayanan', album: 'Dada (2023)', genre: 'Soundtrack', duration: 4, favorite: false, playCount: 0, src: 'songs/song1.mpeg', image: 'songs/song1.jpg', details: 'Film: Dada (2023)\nSong Title/Context: Vaa Vaa En Uyire / Thayaga Naan\nSinger: Sathya Narayanan\nMusic Director: Jen Martin\nLyricist: Edavan\nTheme: Emotional parenthood, unconditional love, and sacrifice\nCast: Kavin and Aparna Das' },
  { id: 2, title: 'Karuppana Kaiyil', artist: 'Ranjith & Roshini', album: 'Thaamirabharani (2007)', genre: 'Romantic/Dance', duration: 3.5, favorite: false, playCount: 0, src: 'songs/song2.mpeg', image: 'songs/song2.jpg', details: 'Movie: Thaamirabharani (2007)\nMusic Director: Yuvan Shankar Raja\nSingers: Ranjith and Roshini\nLyricist: Na. Muthukumar\nCast: Vishal and Muktha\nGenre: Romantic/Dance\nDuration: Approximately 3:28' },
  { id: 3, title: 'Vayadi Petha Pulla', artist: 'Aaradhana Sivakarthikeyan, Sivakarthikeyan, Vaikom Vijayalakshmi, Dhibu Ninan Thomas', album: 'Kanaa (2018)', genre: 'Melody', duration: 4.1, favorite: false, playCount: 0, src: 'songs/song3.mpeg', image: 'songs/song3.jpg', details: 'Singers: Aaradhana Sivakarthikeyan, Sivakarthikeyan, Vaikom Vijayalakshmi, Dhibu Ninan Thomas\nMusic Composer: Dhibu Ninan Thomas\nLyricist: GKB\nContext: Heartwarming father-daughter song tracing Aishwarya\'s childhood\nHighlights: Massive hit with over 50 million views\nAlbum: Released in 2018 under Sony Music\nDuration: Approximately 4:06' },
  { id: 4, title: 'Vaa Kannamma', artist: 'Hesham Abdul Wahab & Uthara Unnikrishnan', album: 'Once More', genre: 'Romance', duration: 4, favorite: false, playCount: 0, src: 'songs/song4.mpeg', image: 'songs/song4.jpg', details: 'Song Title: Vaa Kannamma\nMovie Name: Once More\nSinger(s): Hesham Abdul Wahab, Uthara Unnikrishnan\nComposer: Hesham Abdul Wahab\nCast: Arjun Das, Aditi Shankar\nLyricist: Vignesh Srikanth' },
  { id: 5, title: 'Aadukalam Love BGM', artist: 'G.V. Prakash Kumar', album: 'Aadukalam', genre: 'BGM', duration: 4, favorite: false, playCount: 0, src: 'songs/song5.mpeg', image: 'songs/song5.jpg', details: 'Style and Instrumentation: Rural Madurai folk elements, energetic percussion, romantic themes\nHeroic/Action Theme: Trumpets during action scenes\nLove/Romance Theme: Soft melodic accompaniment\nEmotional Theme: Dramatic scoring for high-stakes moments' },
  { id: 6, title: 'Kamaatchi Maaman', artist: 'Sunder Chandran', album: 'Independent Tamil Music', genre: 'Romantic', duration: 4, favorite: false, playCount: 0, src: 'songs/song6.mpeg', image: 'songs/song6.jpg', details: 'Singer/Artist: Sunder Chandran\nSong Title: KAMATCHI\nRelease Year: 2023\nGenre: Independent Tamil Music / Romantic' },
  { id: 7, title: 'Vayadi Petha Pulla (Short Version)', artist: 'Aaradhana Sivakarthikeyan, Sivakarthikeyan, Vaikom Vijayalakshmi', album: 'Kanaa (2018)', genre: 'Melody', duration: 4.1, favorite: false, playCount: 0, src: 'songs/song7.mpeg', image: 'songs/song7.jpg', details: 'Film: Kanaa (2018)\nMusic Director: Dhibu Ninan Thomas\nSingers: Aaradhana Sivakarthikeyan, Sivakarthikeyan, Vaikom Vijayalakshmi\nLyrics: GKB\nTheme: Father-daughter relationship and achieving dreams\nProduction: Sivakarthikeyan Productions\nDuration: 4:06' },
  { id: 8, title: 'Karuppana Kaiyil (Remix)', artist: 'Ranjith & Roshini', album: 'Thaamirabharani (2007)', genre: 'Remix', duration: 3.5, favorite: false, playCount: 0, src: 'songs/song8.mpeg', image: 'songs/song8.jpg', details: 'Movie: Thaamirabharani (2007)\nMusic Director: Yuvan Shankar Raja\nSingers: Ranjith and Roshini\nLyricist: Na. Muthukumar\nCast: Vishal and Muktha\nGenre: Romantic/Dance\nDuration: Approximately 3:28' },
  { id: 9, title: 'Engae Andha Vennila', artist: 'Unni Menon & Sujatha', album: 'Varushamellam Vasantham (2002)', genre: 'Romance', duration: 4, favorite: false, playCount: 0, src: 'songs/song9.mpeg', image: 'songs/song9.jpg', details: 'Song Title: Engey Andha Vennila\nMovie: Varushamellam Vasantham (2002)\nMusic Director: Sirpi\nSingers: Unni Menon, Sujatha\nTheme: Romantic, emotional melodious song' },
  { id: 10, title: 'Polladhavan Bike BGM', artist: 'G.V. Prakash Kumar', album: 'Polladhavan', genre: 'Instrumental', duration: 4, favorite: false, playCount: 0, src: 'songs/song10.mpeg', image: 'songs/song10.jpg', details: 'Composer: G.V. Prakash Kumar\nThemes: Pulsar BGM, Love BGM, Action/Ravi Theme\nNotes: Fast-paced guitar riffs, soft romantic melodies, intense brass/percussion for confrontations' },
  { id: 11, title: 'Neenda Neenda Kaalam', artist: 'Uthra Unnikrishnan', album: 'Tamil Birthday Song', genre: 'Celebration', duration: 4, favorite: false, playCount: 0, src: 'songs/song11.mpeg', image: 'songs/song11.jpg', details: 'Genre: Tamil Birthday Song\nSinger: Often associated with or covered by Uthra Unnikrishnan\nTheme: Birthday wishes for long life, knowledge, and success\nKey Lyrics: Neenda neenda kaalam (Live for a long, long time)' },
  { id: 12, title: 'Odi Odi Utkalandha Jothiyae', artist: 'Various', album: 'Shivavaakkiyar Tradition', genre: 'Spiritual', duration: 4, favorite: false, playCount: 0, src: 'songs/song12.mpeg', image: 'songs/song12.jpg', details: 'Original Author: Siddhar Shivavaakkiyar\nTheme: Mahadeva is within us\nPhilosophical Content: God is an inward flame, not just external temples\nFeatures: Five Letters (Anchaeluthu - Namachivaya)\nContext: Tamil Saivite traditions, Navratri and Sivaratri celebrations' }
];

let filteredSongs = [...songs];
let recentPlayed = [];
let currentSong = null;
let shuffleMode = false;
let repeatMode = false;

const searchInput = document.getElementById('search');
const genreSelect = document.getElementById('genreFilter');
const artistSelect = document.getElementById('artistFilter');
const playlistContainer = document.getElementById('playlist');
const nowPlayingEl = document.getElementById('nowPlaying');
const nowPlayingImage = document.getElementById('nowPlayingImage');
const trackAlbum = document.getElementById('trackAlbum');
const trackDurationEl = document.getElementById('trackDuration');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const volumeSlider = document.getElementById('volumeSlider');
const recentList = document.getElementById('recent');
const audioPlayer = document.getElementById('audioPlayer');
const trackCountEl = document.getElementById('trackCount');
const filterInfoEl = document.getElementById('filterInfo');

function formatTime(seconds) {
  if (Number.isNaN(seconds) || seconds === Infinity) {
    return '0:00';
  }
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

function updateTrackSummary() {
  if (trackCountEl) {
    trackCountEl.textContent = `${filteredSongs.length} track${filteredSongs.length === 1 ? '' : 's'}`;
  }
  if (filterInfoEl) {
    filterInfoEl.textContent = `Showing ${filteredSongs.length} of ${songs.length} songs`;
  }
}

function displaySongs(list) {
  if (!playlistContainer) return;
  playlistContainer.innerHTML = '';

  if (list.length === 0) {
    playlistContainer.innerHTML = '<p class="empty">No songs found.</p>';
    updateTrackSummary();
    return;
  }

  list.forEach(song => {
    const div = document.createElement('div');
    div.className = 'card';
    const detailsHtml = song.details ? song.details.replace(/\n/g, '<br>') : '';
    div.innerHTML = `
      <img src="${song.image}" alt="Album art for ${song.title}" />
      <h3>${song.title}</h3>
      <p>${song.artist}</p>
      <p>${song.album}</p>
      <p>${song.duration} min</p>
      <p class="song-details">${detailsHtml}</p>
    `;
    div.addEventListener('click', () => playSong(song));
    playlistContainer.appendChild(div);
  });

  updateTrackSummary();
}

function setCurrentSong(song, autoplay = false) {
  if (!audioPlayer || !nowPlayingEl) return;
  currentSong = song;
  audioPlayer.src = song.src;
  nowPlayingEl.textContent = `${song.title} - ${song.artist}`;

  if (nowPlayingImage) {
    nowPlayingImage.src = song.image;
    nowPlayingImage.alt = `Artwork for ${song.title}`;
  }
  if (trackAlbum) {
    trackAlbum.textContent = song.album;
  }
  if (trackDurationEl) {
    trackDurationEl.textContent = `${song.duration} min`;
  }
  if (autoplay) {
    audioPlayer.play().catch(() => {});
  }
  updatePlayPauseButton();
}

function playSong(song) {
  if (!audioPlayer) return;
  setCurrentSong(song, true);
  song.playCount += 1;
  recentPlayed = [song, ...recentPlayed.filter(item => item.id !== song.id)].slice(0, 5);
  updateRecent();
}

function updateRecent() {
  if (!recentList) return;
  recentList.innerHTML = '';
  recentPlayed.forEach(song => {
    const li = document.createElement('li');
    li.textContent = song.title;
    recentList.appendChild(li);
  });
}

function togglePlayPause() {
  if (!currentSong) {
    if (filteredSongs.length > 0) {
      playSong(filteredSongs[0]);
    }
    return;
  }
  if (audioPlayer.paused) {
    audioPlayer.play().catch(() => {});
  } else {
    audioPlayer.pause();
  }
}

function updatePlayPauseButton() {
  if (!playPauseBtn) return;
  playPauseBtn.textContent = audioPlayer && audioPlayer.paused ? '▶️' : '⏸';
}

function getCurrentIndex() {
  if (!currentSong) return -1;
  return filteredSongs.findIndex(song => song.id === currentSong.id);
}

function playNext() {
  if (filteredSongs.length === 0) return;
  if (shuffleMode) {
    const randomIndex = Math.floor(Math.random() * filteredSongs.length);
    playSong(filteredSongs[randomIndex]);
    return;
  }
  const currentIndex = getCurrentIndex();
  const nextIndex = currentIndex < filteredSongs.length - 1 ? currentIndex + 1 : 0;
  playSong(filteredSongs[nextIndex]);
}

function playPrevious() {
  if (filteredSongs.length === 0) return;
  if (shuffleMode) {
    const randomIndex = Math.floor(Math.random() * filteredSongs.length);
    playSong(filteredSongs[randomIndex]);
    return;
  }
  const currentIndex = getCurrentIndex();
  const previousIndex = currentIndex > 0 ? currentIndex - 1 : filteredSongs.length - 1;
  playSong(filteredSongs[previousIndex]);
}

function toggleShuffle() {
  shuffleMode = !shuffleMode;
  if (shuffleBtn) shuffleBtn.classList.toggle('active', shuffleMode);
}

function toggleRepeat() {
  repeatMode = !repeatMode;
  if (repeatBtn) repeatBtn.classList.toggle('active', repeatMode);
}

function updateProgress() {
  if (!audioPlayer || !progressBar || !currentTimeEl || !totalTimeEl) return;
  const duration = audioPlayer.duration || 0;
  const currentTime = audioPlayer.currentTime || 0;
  progressBar.value = duration ? (currentTime / duration) * 100 : 0;
  currentTimeEl.textContent = formatTime(currentTime);
  totalTimeEl.textContent = formatTime(duration);
}

function handleSeek() {
  if (!audioPlayer || !progressBar || !audioPlayer.duration) return;
  audioPlayer.currentTime = (progressBar.value / 100) * audioPlayer.duration;
}

function handleTrackEnd() {
  if (repeatMode) {
    audioPlayer.currentTime = 0;
    audioPlayer.play().catch(() => {});
    return;
  }
  playNext();
}

function applyFilters() {
  if (!genreSelect || !artistSelect || !searchInput) return;
  const genre = genreSelect.value;
  const artist = artistSelect.value;
  const query = searchInput.value.trim().toLowerCase();
  filteredSongs = songs.filter(song => {
    const matchesGenre = genre === 'All' || song.genre === genre;
    const matchesArtist = artist === 'All' || song.artist === artist;
    const matchesSearch =
      query === '' ||
      song.title.toLowerCase().includes(query) ||
      song.artist.toLowerCase().includes(query) ||
      song.album.toLowerCase().includes(query);
    return matchesGenre && matchesArtist && matchesSearch;
  });
  displaySongs(filteredSongs);
}

function sortBy(key) {
  filteredSongs.sort((a, b) => {
    const aValue = a[key];
    const bValue = b[key];
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return aValue - bValue;
    }
    return String(aValue).localeCompare(String(bValue));
  });
  displaySongs(filteredSongs);
}

function initFilters() {
  if (!genreSelect || !artistSelect) return;
  genreSelect.innerHTML = '<option value="All">All Genres</option>';
  artistSelect.innerHTML = '<option value="All">All Artists</option>';
  const genres = [...new Set(songs.map(song => song.genre))];
  const artists = [...new Set(songs.map(song => song.artist))];
  genres.forEach(genre => {
    const opt = document.createElement('option');
    opt.value = genre;
    opt.textContent = genre;
    genreSelect.appendChild(opt);
  });
  artists.forEach(artist => {
    const opt = document.createElement('option');
    opt.value = artist;
    opt.textContent = artist;
    artistSelect.appendChild(opt);
  });
  genreSelect.addEventListener('change', applyFilters);
  artistSelect.addEventListener('change', applyFilters);
}

function initApp() {
  if (!searchInput || !genreSelect || !artistSelect || !playlistContainer || !nowPlayingEl || !recentList || !audioPlayer) {
    console.error('Missing required DOM elements. Check that the page structure matches the script.');
    return;
  }
  initFilters();
  displaySongs(songs);
  updateTrackSummary();
  searchInput.addEventListener('input', applyFilters);
  if (playPauseBtn) playPauseBtn.addEventListener('click', togglePlayPause);
  if (prevBtn) prevBtn.addEventListener('click', playPrevious);
  if (nextBtn) nextBtn.addEventListener('click', playNext);
  if (shuffleBtn) shuffleBtn.addEventListener('click', toggleShuffle);
  if (repeatBtn) repeatBtn.addEventListener('click', toggleRepeat);
  if (progressBar) progressBar.addEventListener('input', handleSeek);
  if (volumeSlider) {
    volumeSlider.addEventListener('input', () => {
      if (audioPlayer) {
        audioPlayer.volume = parseFloat(volumeSlider.value);
      }
    });
  }
  audioPlayer.volume = volumeSlider ? parseFloat(volumeSlider.value) : 0.8;
  audioPlayer.addEventListener('timeupdate', updateProgress);
  audioPlayer.addEventListener('loadedmetadata', updateProgress);
  audioPlayer.addEventListener('ended', handleTrackEnd);
  audioPlayer.addEventListener('play', updatePlayPauseButton);
  audioPlayer.addEventListener('pause', updatePlayPauseButton);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
