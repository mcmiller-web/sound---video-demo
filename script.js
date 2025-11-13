// Get video and control elements
const videoPlayer = document.getElementById('videoPlayer');
const playButton = document.getElementById('playButton');
const pauseButton = document.getElementById('pauseButton');

// Play button functionality
playButton.addEventListener('click', () => {
    videoPlayer.play();
});

// Pause button functionality
pauseButton.addEventListener('click', () => {
    videoPlayer.pause();
});

