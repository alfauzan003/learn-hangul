let hangulData = {};
let words = [];
let currentWord = null;
let attempts = 0;
let correctCount = 0;
let totalCount = 0;
let streakCount = 0;
let isAnswered = false;

import { setCurrentWord } from "./state.js";
import { playAudio } from "./audio.js";

export function initQuiz(data, wordList) {
    hangulData = data;
    words = wordList;
    loadNewWord();
}

export function loadNewWord() {
    isAnswered = false;
    const filteredWords = getFilteredWords();
    if (filteredWords.length === 0) {
        alert("Pilih setidaknya beberapa huruf untuk memulai latihan!");
        document.getElementById("settingsModal").classList.add("active");
        return;
    }

    currentWord =
        filteredWords[Math.floor(Math.random() * filteredWords.length)];
    setCurrentWord(currentWord);
    document.getElementById("hangulWord").textContent = currentWord.hangul;
    document.getElementById("romanizationInput").value = "";
    document.getElementById("romanizationInput").className =
        "romanization-input";
    hideElement("feedback");
    hideElement("nextBtn");
    hideElement("playAudioBtn"); // pastikan disembunyikan

    attempts = 0;
    updateAttemptsIndicator();
    document.getElementById("romanizationInput").focus();
}

export function checkAnswer() {
    if (isAnswered) {
        nextWord();
        return;
    }

    const input = document.getElementById("romanizationInput");
    const userAnswer = input.value.toLowerCase().trim();

    if (userAnswer === currentWord.roman) {
        setFeedback(
            "correct",
            `BENAR! "${currentWord.hangul}" = "${currentWord.roman}" (${currentWord.meaning})`
        );
        input.className = "romanization-input correct";
        showElement("nextBtn");

        correctCount++;
        totalCount++;
        streakCount++;
        updateStats();

        playAudio();
        showElement("playAudioBtn");
        isAnswered = true;
    } else {
        attempts++;
        updateAttemptsIndicator();

        if (attempts >= 3) {
            setFeedback(
                "show-answer",
                `Jawaban yang benar: "${currentWord.roman}" (${currentWord.meaning})`
            );
            input.className = "romanization-input incorrect";
            showElement("nextBtn");

            totalCount++;
            streakCount = 0;
            updateStats();
        } else {
            setFeedback("incorrect", `Salah! Coba lagi`);
            input.className = "romanization-input incorrect";
            setTimeout(() => {
                input.value = "";
                input.className = "romanization-input";
                input.focus();
            }, 800);
        }
    }
}

export function nextWord() {
    loadNewWord();
}

function getFilteredWords() {
    const enabledLetters = [];
    Object.values(hangulData).forEach((category) => {
        category.forEach((letter) => {
            if (letter.checked) enabledLetters.push(letter.hangul);
        });
    });

    if (!enabledLetters.length) return [];

    return words.filter((word) => {
        const decomposed = [...word.hangul].flatMap(decomposeHangul);
        return decomposed.every((ch) => enabledLetters.includes(ch));
    });
}

function decomposeHangul(syllable) {
    const baseCode = syllable.charCodeAt(0) - 0xac00;
    const initialConsonants = [
        "ㄱ",
        "ㄲ",
        "ㄴ",
        "ㄷ",
        "ㄸ",
        "ㄹ",
        "ㅁ",
        "ㅂ",
        "ㅃ",
        "ㅅ",
        "ㅆ",
        "ㅇ",
        "ㅈ",
        "ㅉ",
        "ㅊ",
        "ㅋ",
        "ㅌ",
        "ㅍ",
        "ㅎ",
    ];
    const vowels = [
        "ㅏ",
        "ㅐ",
        "ㅑ",
        "ㅒ",
        "ㅓ",
        "ㅔ",
        "ㅕ",
        "ㅖ",
        "ㅗ",
        "ㅘ",
        "ㅙ",
        "ㅚ",
        "ㅛ",
        "ㅜ",
        "ㅝ",
        "ㅞ",
        "ㅟ",
        "ㅠ",
        "ㅡ",
        "ㅢ",
        "ㅣ",
    ];
    const finals = [
        "",
        "ㄱ",
        "ㄲ",
        "ㄳ",
        "ㄴ",
        "ㄵ",
        "ㄶ",
        "ㄷ",
        "ㄹ",
        "ㄺ",
        "ㄻ",
        "ㄼ",
        "ㄽ",
        "ㄾ",
        "ㄿ",
        "ㅀ",
        "ㅁ",
        "ㅂ",
        "ㅄ",
        "ㅅ",
        "ㅆ",
        "ㅇ",
        "ㅈ",
        "ㅊ",
        "ㅋ",
        "ㅌ",
        "ㅍ",
        "ㅎ",
    ];

    const initial = initialConsonants[Math.floor(baseCode / 588)];
    const vowel = vowels[Math.floor((baseCode % 588) / 28)];
    const final = finals[baseCode % 28];

    return final ? [initial, vowel, final] : [initial, vowel];
}

function updateAttemptsIndicator() {
    const dots = document.querySelectorAll(".attempt-dot");
    dots.forEach((dot, index) => {
        dot.className = "attempt-dot";
        if (index < attempts) dot.classList.add("failed");
    });
}

function updateStats() {
    document.getElementById("correctCount").textContent = correctCount;
    document.getElementById("totalCount").textContent = totalCount;
    document.getElementById("streakCount").textContent = streakCount;
}

function setFeedback(type, message) {
    const feedback = document.getElementById("feedback");
    feedback.className = `feedback ${type}`;
    feedback.textContent = message;
    showElement("feedback");
}

function showElement(id) {
    document.getElementById(id).classList.remove("hidden");
}

function hideElement(id) {
    document.getElementById(id).classList.add("hidden");
}
