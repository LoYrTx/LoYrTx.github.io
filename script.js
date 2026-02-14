/* ПОЖЕЛАНИЯ */
const wishes = [
    "Я люблю тебя💕",
    "Ты самая красивая девочка)",
    "Надеюсь, ты всегда будешь улыбаться",
    "Обожаю тебе",
    "Хочу всегда быть рядом",
    "Даже в тишине приятно быть с тобой",
    "Хочу спать с тобой в одной кровати",
    "Я верю, что у нас всё получится",
    "Ты добрая)",
    "Улыбчивая)",
    "Ты только моя",
    "Моя принцесса",
    "Хочу путешествовать с тобой",
    "Самая сладкая киска)",
    "Самая умная",
    "Ты делаешь меня счастливым",
    "Люблю тебя, красавица"
    
];

let wishIndex = 0;
const wishText = document.getElementById("wish");
const wishBtn = document.getElementById("wishBtn");

wishBtn.addEventListener("click", () => {
    wishText.style.opacity = 0;

    setTimeout(() => {
        wishText.textContent = wishes[wishIndex];
        wishText.style.opacity = 1;
        wishIndex = (wishIndex + 1) % wishes.length;
    }, 300);
});

/* ПЛЕЕР */
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const progressContainer = document.getElementById("progress-container");
const time = document.getElementById("time");

let isPlaying = false;

playBtn.addEventListener("click", () => {
    if (isPlaying) {
        audio.pause();
        playBtn.textContent = "▶";
    } else {
        audio.play();
        playBtn.textContent = "❚❚";
    }
    isPlaying = !isPlaying;
});

audio.addEventListener("timeupdate", () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + "%";

    const minutes = Math.floor(audio.currentTime / 60);
    const seconds = Math.floor(audio.currentTime % 60)
        .toString()
        .padStart(2, "0");
    time.textContent = `${minutes}:${seconds}`;
});

progressContainer.addEventListener("click", (e) => {
    const width = progressContainer.clientWidth;
    audio.currentTime = (e.offsetX / width) * audio.duration;
});

