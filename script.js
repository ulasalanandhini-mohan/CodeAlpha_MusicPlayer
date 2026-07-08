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

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

let currentSong = 0;
let isPlaying = false;

// Load Song
function loadSong(index) {
    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;
    audio.src = songs[index].src;
    cover.src = songs[index].cover;

    progress.value = 0;
    currentTime.textContent = "0:00";

     
}

loadSong(currentSong);


// Play & Pause
playBtn.addEventListener("click", () => {

    if (isPlaying) {
        audio.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        cover.classList.remove("playing");
    } else {
        audio.play();
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cover.classList.add("playing");
    }

    isPlaying = !isPlaying;
});

// Next Song
nextBtn.addEventListener("click", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    updatePlaylist();

    audio.play();
    isPlaying = true;

    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    cover.classList.add("playing");
});

// Previous Song
prevBtn.addEventListener("click", () => {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    updatePlaylist();

    audio.play();
    isPlaying = true;

    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    cover.classList.add("playing");
});

// Update Progress Bar
audio.addEventListener("timeupdate", () => {

    if (audio.duration) {

        progress.value = (audio.currentTime / audio.duration) * 100;

        currentTime.textContent = formatTime(audio.currentTime);
        duration.textContent = formatTime(audio.duration);

    }

});

// Seek Song
progress.addEventListener("input", () => {

    audio.currentTime = (progress.value / 100) * audio.duration;

});

// Volume Control
volume.addEventListener("input", () => {

    audio.volume = volume.value;

});

// Auto Play Next Song
audio.addEventListener("ended", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);
    updatePlaylist();

    audio.play();

    playBtn.innerHTML = '<i class="fas fa-pause"></i>';

    cover.classList.add("playing");

    isPlaying = true;

});

// Format Time
function formatTime(time) {

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

}
const favoriteBtn = document.getElementById("favorite");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");

let repeat = false;

// Favorite
favoriteBtn.addEventListener("click", () => {

    favoriteBtn.classList.toggle("active");

    if(favoriteBtn.classList.contains("active")){

        favoriteBtn.innerHTML='<i class="fas fa-heart"></i>';

    }else{

        favoriteBtn.innerHTML='<i class="far fa-heart"></i>';

    }

});

// Shuffle
shuffleBtn.addEventListener("click",()=>{

    currentSong=Math.floor(Math.random()*songs.length);

    loadSong(currentSong);
    updatePlaylist();

    audio.play();

    playBtn.innerHTML='<i class="fas fa-pause"></i>';

    cover.classList.add("playing");

    isPlaying=true;

});

// Repeat

repeatBtn.addEventListener("click",()=>{

    repeat=!repeat;

    audio.loop=repeat;

    repeatBtn.style.background=repeat?"#667eea":"white";

    repeatBtn.style.color=repeat?"white":"#667eea";

});
// Playlist
const playlistItems = document.querySelectorAll("#playlist li");

playlistItems.forEach((item) => {

    item.addEventListener("click", () => {

        currentSong = Number(item.dataset.index);

        loadSong(currentSong);
        updatePlaylist();

        console.log("Current song:", songs[currentSong].title);
        console.log("Audio source:", audio.src);

        audio.play()
            .then(() => {
                console.log("Playing...");
            })
            .catch(err => {
                console.log("Play Error:", err);
            });

        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        cover.classList.add("playing");
        isPlaying = true;

    });

});


function updatePlaylist(){

    playlistItems.forEach(item=>{
        item.classList.remove("active");
    });

    playlistItems[currentSong].classList.add("active");

}

loadSong(currentSong);
updatePlaylist();
