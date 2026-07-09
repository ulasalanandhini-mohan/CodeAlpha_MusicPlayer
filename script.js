const songs = [
    {
        title: "Games Worldbeat",
        artist: "Mixkit",
        src: "music/song1.mp3",
        cover: "images/cover1.jpg"
    },
    {
        title: "If I Could Then I Would",
        artist: "Mixkit",
        src: "music/song2.mp3",
        cover: "images/cover2.jpg"
    },
    {
        title: "We'll Be Okay",
        artist: "Mixkit",
        src: "music/song3.mp3",
        cover: "images/cover3.jpg"
    }
];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.querySelector(".cover");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const favoriteBtn = document.getElementById("favorite");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const playlistItems = document.querySelectorAll("#playlist li");

let currentSong = 0;
let isPlaying = false;
let repeat = false;
let favorites = [false, false, false];

// Load Song
function loadSong(index) {

    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;
    audio.src = songs[index].src;
    cover.src = songs[index].cover;

    progress.value = 0;
    currentTime.textContent = "0:00";

    audio.onloadedmetadata = () => {
        duration.textContent = formatTime(audio.duration);
    };

    updatePlaylist();
    updateFavoriteButton();
}

// Play Song
function playSong() {

    audio.play();

    playBtn.innerHTML = '<i class="fas fa-pause"></i>';

    cover.classList.add("playing");

    isPlaying = true;
}

// Pause Song
function pauseSong() {

    audio.pause();

    playBtn.innerHTML = '<i class="fas fa-play"></i>';

    cover.classList.remove("playing");

    isPlaying = false;
}

// Play / Pause Button
playBtn.addEventListener("click", () => {

    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }

});

// Next Button
nextBtn.addEventListener("click", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();

});

// Previous Button
prevBtn.addEventListener("click", () => {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    playSong();

});

// Playlist Click
playlistItems.forEach((item) => {

    item.addEventListener("click", () => {

        currentSong = Number(item.dataset.index);

        loadSong(currentSong);

        playSong();

    });

});

// Shuffle
shuffleBtn.addEventListener("click", () => {

    currentSong = Math.floor(Math.random() * songs.length);

    loadSong(currentSong);

    playSong();

});

// Repeat
repeatBtn.addEventListener("click", () => {

    repeat = !repeat;

    audio.loop = repeat;

    repeatBtn.style.background = repeat ? "#667eea" : "white";
    repeatBtn.style.color = repeat ? "white" : "#667eea";

});

// Favorite
favoriteBtn.addEventListener("click", () => {

    favorites[currentSong] = !favorites[currentSong];

    updateFavoriteButton();

});

// Progress Bar
audio.addEventListener("timeupdate", () => {

    if (audio.duration) {

        progress.value = (audio.currentTime / audio.duration) * 100;

        currentTime.textContent = formatTime(audio.currentTime);
        duration.textContent = formatTime(audio.duration);

    }

});

// Seek
progress.addEventListener("input", () => {

    audio.currentTime = (progress.value / 100) * audio.duration;

});

// Volume
volume.addEventListener("input", () => {

    audio.volume = volume.value;

});

// Auto Next
audio.addEventListener("ended", () => {

    if (!repeat) {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }

        loadSong(currentSong);

        playSong();

    }

});

// Playlist Highlight
function updatePlaylist() {

    playlistItems.forEach(item => {
        item.classList.remove("active");
    });

    playlistItems[currentSong].classList.add("active");

}

// Favorite Update
function updateFavoriteButton() {

    if (favorites[currentSong]) {

        favoriteBtn.classList.add("active");
        favoriteBtn.innerHTML = '<i class="fas fa-heart"></i>';

    } else {

        favoriteBtn.classList.remove("active");
        favoriteBtn.innerHTML = '<i class="far fa-heart"></i>';

    }

}

// Time Format
function formatTime(time) {

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

}

// Initial Load
loadSong(currentSong);