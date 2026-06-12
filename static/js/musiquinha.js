
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const lyricsBox = document.getElementById("lyrics");



const lyrics = [
    { time: 15.0, text: "I thought I had it figured out" },
    { time: 17.0, text: "But love is just a game to play" },
    { time: 20.0, text: "When I met you I found out" },
    { time: 24.0, text: "My heart was just ashamed to be" },
    { time: 26.0, text: "Connected to me for making it lonely" },
    { time: 32.0, text: "Blaming every single person but myself" },
    { time: 36.0, text: "And then I saw your eyes" },

    { time: 50.0, text: "I let my world go very dark" },
    { time: 52.0, text: "Felt the damage in my soul" },
    { time: 55.0, text: "That is when I learned to be alone" },
    { time: 60.0, text: "Wasted my days, blocked out the pain" },
    { time: 66.0, text: "Lost my love, my trust, and all control" },
    { time: 72.0, text: "And then I saw your eyes" },

    { time: 74.0, text: "Something happened, I felt happy" },
    { time: 80.0, text: "More than I ever felt before" },
    { time: 85.0, text: "No sight, no trace of the mess I made" },
    { time: 90.0, text: "You picked every piece of me off the floor" },

    { time: 106.0, text: "Just when I thought the door was closed" },
    { time: 109.0, text: "And had no key" },
    { time: 112.0, text: "You had found the lock inside of me" },
    { time: 116.0, text: "Fading away you found a way" },
    { time: 121.0, text: "To look at me like nobody did before" },
    { time: 126.0, text: "Right into my eyes" },

    { time: 130.0, text: "Something happened, I felt happy" },
    { time: 135.0, text: "More than I ever felt before" },
    { time: 141.0, text: "No sight, no trace of the mess I made" },
    { time: 146.0, text: "You picked every piece of me off the floor" },

    { time: 162.0, text: "Put me back together, put me back together" },
    { time: 167.0, text: "Put me back together (Oh, yeah)" },
    { time: 172.0, text: "Put me back together (Oh, yeah)" },
    { time: 183.0, text: "Put me back together, put me back together, oh" },
    { time: 188.0, text: "Put me back together, put me back together, oh" },
    { time: 194.0, text: "Put me back together, put me back together, ooh" },
    { time: 190.0, text: "Put me back together, put me back together" },

    { time: 209.0, text: "Something happened, I felt happy" },
    { time: 214.0, text: "More than I ever felt before" },
    { time: 220.0, text: "No sight, no trace of the mess I made" },
    { time: 225.0, text: "You picked every piece of me off the floor" },

    { time: 231.0, text: "Something happened, something happened" },
    { time: 235.0, text: "Something happened, I'm happy now" },
    { time: 241.0, text: "Something happened, I'm happy now" },
    { time: 247.0, text: "You picked every piece of me off the floor" }
];

lyrics.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("line");
    div.textContent = item.text;
    lyricsBox.appendChild(div);
});

const lines = document.querySelectorAll(".line");

playBtn.addEventListener("click", () => {

    if(audio.paused){
        audio.play();
        playBtn.textContent = "❚❚";
    }else{
        audio.pause();
        playBtn.textContent = "▶";
    }

});

audio.addEventListener("timeupdate", () => {

    if(audio.duration){
        progress.value =
            (audio.currentTime / audio.duration) * 100;
    }

    let current = 0;

    lyrics.forEach((item, index) => {
        if(audio.currentTime >= item.time){
            current = index;
        }
    });

    lines.forEach(line =>
        line.classList.remove("active")
    );

    if(lines[current]){
        lines[current].classList.add("active");
    }

    const lineHeight = 55;
    const visibleLines = 4;
    const centerOffset = (visibleLines / 2 - 0.5) * lineHeight;

    const offset =
        (current * lineHeight) -
        ((visibleLines - 1) / 2 * lineHeight);

    lyricsBox.style.transform =
        `translateY(${-current * lineHeight + centerOffset}px)`

});

progress.addEventListener("input", () => {

    if(audio.duration){
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }

});
