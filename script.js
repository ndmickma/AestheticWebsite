// === Live Date ===
const datePill = document.querySelector('.date-pill');
const today = new Date();
const formattedDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
});
datePill.textContent = `📅 ${formattedDate}`;

// === Mood Picker === 
const moodButtons = document.querySelectorAll('.mood-btn');
const moodStatus = document.getElementById('mood-status');

moodButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        moodButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        moodStatus.textContent = `current vibe: ${btn.dataset.mood}`;
    })
})

// === Lo-Fi Music Player ===
const tracks = [
    { title: 'rainy afternoon tea', artist: 'chillhop beats • study mix', file: 'music/rainy.wav' },
    { title: 'midnight matcha', artist: 'cozy synth • late night', file: 'music/matcha.wav' },
    { title: 'clouds over hills', artist: 'pastel lofi • focus radio', file: 'music/clouds.wav' }
];

let currentTrack = 0;
let isPlaying = false;
const audio = new Audio();

const musicCard = document.querySelector('.music-card');
const trackTitle = document.querySelector('.track-info h3');
const trackArtist = document.querySelector('.track-info p');
const progressFill = document.querySelector('.progress-fill');
const timeStamps = document.querySelectorAll('.time-stamps span');
const ctrlButtons = document.querySelectorAll('.ctrl-btn');
const prevBtn = ctrlButtons[0];
const playBtn = ctrlButtons[1];
const nextBtn = ctrlButtons[2];

//start paused so browser allows audio when Play clicked
musicCard.classList.add('paused');
playBtn.textContent = '▶';

function formatTime(secs) {
   if (isNaN(secs)) return '0:00';
   const mins = Math.floor(secs / 60);
   const rem = Math.floor(secs % 60);
   return `${mins}:${rem < 10 ? '0' : ''}${rem}`;
}

function loadTrack(index) {
    const track = tracks[index];
    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;
    audio.src = track.file;
    progressFill.style.width = '0%';
    timeStamps[0].textContent = '0:00';
    timeStamps[1].textContent = '0:00';
}

function togglePlay() {
    isPlaying = !isPlaying;
    if(isPlaying) {
        musicCard.classList.remove('paused');
        playBtn.textContent = '⏸';
        audio.play();
    } else {
        musicCard.classList.add('paused');
        playBtn.textContent = '▶';
        audio.pause();
    }
}

function nextTrack() {
    currentTrack = (currentTrack + 1) % tracks.length;
    loadTrack(currentTrack);
    if(isPlaying) audio.play()
}

function prevTrack() {
    currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrack);
    if (isPlaying) audio.play();
}

//automatically update total lenght when a song loads
audio.addEventListener('loadedmetadata', () => {
    timeStamps[1].textContent = formatTime(audio.duration);
});

//automatically move the progress bar and timer as the song plays
audio.addEventListener('timeupdate', () => {
    if(!audio.duration) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = `${percent}%`;
    timeStamps[0].textContent = formatTime(audio.currentTime);
});

//auto skip to next track when song finihses
audio.addEventListener('ended', nextTrack);

playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);

//load first track on startup
loadTrack(currentTrack);
