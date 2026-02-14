/* ПОЖЕЛАНИЯ */
const wishes = [
    "Пусть каждый день рядом со мной делает тебя счастливее 💕",
    "Ты — самое тёплое, что есть в моей жизни 🤍",
    "Пусть твоя улыбка всегда будет искренней 😊",
    "Я благодарен судьбе за тебя ✨",
    "Пусть любовь всегда будет нашим домом 🏡❤️",
    "Ты — моя радость, спокойствие и вдохновение 🌸",
    "Хочу засыпать и просыпаться с мыслью о тебе 💭",
    "Пусть все твои мечты сбываются, а я буду рядом 💫",
    "Ты делаешь даже обычные дни особенными ✨",
    "Пусть в твоей жизни будет больше смеха и тепла ☀️",
    "Я люблю тебя больше, чем слова могут сказать ❤️",
    "Ты — мой самый любимый человек 💖",
    "Пусть у нас будет тысяча счастливых моментов и ещё больше впереди 🥰",
    "С тобой даже тишина уютная 🤍",
    "Пусть любовь всегда ведёт нас за руку 💞",
    "Ты — моё счастье без условий ✨",
    "Я выбираю тебя. Каждый день. Снова и снова ❤️",
    "Пусть наш мир будет наполнен нежностью и заботой 🌷",
    "Ты — лучшее, что случилось со мной 💘",
    "Спасибо, что ты есть в моей жизни 🤍",
    "Пусть каждый наш день будет маленьким праздником 🎉",
    "Я люблю в тебе всё — даже мелочи 💫",
    "С тобой хочется строить будущее 🏡",
    "Пусть любовь всегда будет нашим языком ❤️",
    "Ты — моё «навсегда» 💍"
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
