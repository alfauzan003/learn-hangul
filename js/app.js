import {
    initSettings,
    loadSettingsFromStorage,
    saveSettingsToStorage,
    renderSettingsUI,
} from "./settings.js";
import { initQuiz, loadNewWord, checkAnswer, nextWord } from "./quiz.js";
import { playAudio } from "./audio.js";

let hangulData = {};
let words = [];

async function init() {
    // Load data dari JSON
    const hangulRes = await fetch("./data/hangulData.json");
    hangulData = await hangulRes.json();

    const wordsRes = await fetch("./data/words.json");
    words = await wordsRes.json();

    // Load settings dari localStorage
    loadSettingsFromStorage(hangulData);

    // Render UI pengaturan
    renderSettingsUI(hangulData);

    // Init quiz
    initQuiz(hangulData, words);

    // Event listeners
    document.getElementById("saveSettingsBtn").addEventListener("click", () => {
        saveSettingsToStorage(hangulData);
        loadNewWord();
    });

    document.getElementById("settingsBtn").addEventListener("click", () => {
        document.getElementById("settingsModal").classList.toggle("active");
    });

    document
        .getElementById("closeSettingsBtn")
        .addEventListener("click", () => {
            document.getElementById("settingsModal").classList.remove("active");
        });

    document
        .getElementById("romanizationInput")
        .addEventListener("keypress", (e) => {
            if (e.key === "Enter") checkAnswer();
        });

    document.getElementById("nextBtn").addEventListener("click", nextWord);

    document
        .getElementById("playAudioBtn")
        .addEventListener("click", playAudio);
}

init();
