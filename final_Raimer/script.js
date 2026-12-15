const videoPart1= [
                  {src: "videos/clip01.mp4", caption: "Intro to Stop Motion, only using one body part (chopped off)"},
                  {src: "videos/clip02.mp4", caption: "Intro to Stop Motion, clay"},
                  {src: "videos/clip03.mp4", caption: "Intro to Stop Motion, final part 1"},
                  {src: "videos/clip03b.mp4", caption: "Intro to Stop Motion, final part 2"}
                  ];

const videoPart2 = [
                   {src: "videos/clip04.mp4", caption: "Intro to 3D, character jumps"},
                   {src: "videos/clip05.mp4", caption: "Intro to 3D, architecture"},
                   {src: "videos/clip06.mp4", caption: "Intro to 3D, final"}
                   ];

const videoPart3 = [
                   {src: "videos/clip07.mp4", caption: "Humor and Filmmaking, animatic practice part 1"},
                   {src: "videos/clip07b.mp4", caption: "Humor and Filmmaking, animatic practice part 2"},
                   {src: "videos/clip08.mp4", caption: "Humor and Filmmaking, editing practice part 1"},
                   {src: "videos/clip08b.mp4", caption: "Humor and Filmmaking, editing practice part 2"},
                   {src: "videos/clip09.mp4", caption: "Animation Studio, creation of animated short part 1"},
                   {src: "videos/clip09b.mp4", caption: "Animation Studio, creation of animated short part 2"},
                   {src: "videos/clip09c.mp4", caption: "Animation Studio, creation of animated short part 3"}
                   ];

const videoPart4 = [
                   {src: "videos/clip10.mp4", caption: "Experimental Animation, complex loops"},
                   {src: "videos/clip11.mp4", caption: "Experimental Animation, batch processing"},
                   {src: "videos/clip12.mp4", caption: "Experimental Animation, puppets part 1"},
                   {src: "videos/clip12b.mp4", caption: "Experimental Animation, puppets part 2"},
                   {src: "videos/clip13.mp4", caption: "Experimental Animation, rotoscope"}
                   ];

const musicTracks = [
	"sounds/music01.mp3",
	"sounds/music02.mp3",
	"sounds/music03.mp3"
];

const titleOverlay = document.getElementById("titleOverlay");
const player = document.getElementById("player");
const titleText = document.getElementById("titleText"); // NEW
const bgMusic = document.getElementById("bgMusic");
const replayBtn = document.getElementById("replayBtn");

function picker(array) {
  const randomIndex = Math.floor(Math.random() * array.length);
  console.log("Random word:", array[randomIndex]);
  return array[randomIndex];
}

titleOverlay.addEventListener("click", buildVideo);
replayBtn.addEventListener("click", buildVideo);

let playlist = []; // creates an empty array
let currentIndex = 0;

function buildVideo() {
	//titleOverlay.style.display = "none"; // REMOVED
	titleOverlay.classList.add("playing"); //NEW
	player.classList.add("fullscreen");
	replayBtn.style.display = "none";
	
	//STAR MUSIC
	if (bgMusic) {
		bgMusic.src = picker(musicTracks); // random music pick
		bgMusic.currentTime = 0;
		bgMusic.volume = 1;
		bgMusic.play().catch(err => {
			console.warn("Music play interrupted:", err);
});
}
	
	playlist = [
		picker(videoPart1),
		picker(videoPart2),
		picker(videoPart3),
		picker(videoPart4)
];
	
currentIndex = 0;
	
playCurrent();
}


function playCurrent() {
	const current = playlist[currentIndex]; // { src: "...", caption: "..." }
	titleText.textContent = current.caption;
	
	player.src = current.src;
	player.load();
	player.play().catch(err => {
		console.warn("Play interrupted (autoplay policy?):", err);
	});
}

function fadeOutMusic() {
	if (!bgMusic) return;
	
	const fadeDuration = 3000; // total fade time in ms
	const steps = 30; // number of volume steps
	const stepTime = fadeDuration / steps;
	const volumeStep = bgMusic.volume / steps;
	
	const fadeInterval = setInterval(() => {
		// Reduce volume but never go below 0
		bgMusic.volume = Math.max(0, bgMusic.volume - volumeStep);
		
	if (bgMusic.volume <= 0.01) {
		bgMusic.volume = 0;
		bgMusic.pause();
		clearInterval(fadeInterval);
		}
	}, stepTime);
}

// Advance when a video ends
	player.addEventListener("ended", () => {
		currentIndex++;
		if (currentIndex < playlist.length) {
			playCurrent();
		} else {
			console.log("All three parts finished.");
			fadeOutMusic();
			replayBtn.style.display = "block";
		}
});