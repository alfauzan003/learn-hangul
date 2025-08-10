// -----------------------------
// AUDIO MODULE
// -----------------------------

import { getCurrentWord } from "./state.js";

export function playAudio() {
    const current = getCurrentWord();
    if (!current) {
        console.warn("Tidak ada kata aktif untuk diputar.");
        return;
    }

    if ("speechSynthesis" in window) {
        const utterance = new SpeechSynthesisUtterance(current.hangul);
        utterance.lang = "ko-KR";
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    } else {
        alert("Browser Anda tidak mendukung fitur audio");
    }
}
