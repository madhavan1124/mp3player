const songs = [
  { title: "Song One", artist: "Artist A", src: "songs/song1.mp3" },
  { title: "Song Two", artist: "Artist B", src: "songs/song2.mp3" },
  { title: "Song Three", artist: "Artist C", src: "songs/song3.mp3" },
  { title: "Song Four", artist: "Artist D", src: "songs/song4.mp3" },
  { title: "Song Five", artist: "Artist E", src: "songs/song5.mp3" }
];

let songIndex = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");
const playlist = document.getElementById("playlist");

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

// Play Song
function playSong() {
  audio.play();
  playBtn.textContent = "⏸";
}

// Pause Song
function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶";
}

// Toggle Play/Pause
playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

// Next Song
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

// Prev Song
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Update Progress Bar
audio.addEventListener("timeupdate", () => {
  const { currentTime, duration } = audio;
  if (duration) {
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;

    // Update time
    let mins = Math.floor(currentTime / 60);
    let secs = Math.floor(currentTime % 60);
    if (secs < 10) secs = "0" + secs;
    currentTimeEl.textContent = `${mins}:${secs}`;

    let dmins = Math.floor(duration / 60);
    let dsecs = Math.floor(duration % 60);
    if (dsecs < 10) dsecs = "0" + dsecs;
    durationEl.textContent = `${dmins}:${dsecs}`;
  }
});

// Click to seek
progressContainer.addEventListener("click", (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

// Volume Control
volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
});

// Playlist
songs.forEach((song, index) => {
  const div = document.createElement("div");
  div.textContent = `${song.title} - ${song.artist}`;
  div.addEventListener("click", () => {
    songIndex = index;
    loadSong(songs[songIndex]);
    playSong();
  });
  playlist.appendChild(div);
});

// Auto play next song
audio.addEventListener("ended", nextSong);

// Load first song
loadSong(songs[songIndex]);
