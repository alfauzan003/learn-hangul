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
        utterance.rate = 1;
        speechSynthesis.speak(utterance);
    } else {
        alert("Browser Anda tidak mendukung fitur audio");
    }
}
