// -----------------------------
// SETTINGS MODULE
// -----------------------------

export function loadSettingsFromStorage(hangulData) {
    const saved = localStorage.getItem("hangulSettings");
    if (saved) {
        const parsed = JSON.parse(saved);
        Object.keys(hangulData).forEach((category) => {
            if (parsed[category]) {
                hangulData[category] = parsed[category];
            }
        });
    }
}

export function saveSettingsToStorage(hangulData) {
    localStorage.setItem("hangulSettings", JSON.stringify(hangulData));
    document.getElementById("settingsModal").classList.remove("active");
}

export function renderSettingsUI(hangulData) {
    renderLetterGrid("consonantsGrid", hangulData.consonants);
    renderLetterGrid("vowelsGrid", hangulData.vowels);
    renderLetterGrid("doubleConsonantsGrid", hangulData.doubleConsonants);
    renderLetterGrid("compoundVowelsGrid", hangulData.compoundVowels);
}

function renderLetterGrid(gridId, letters) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = "";

    letters.forEach((letter, index) => {
        const div = document.createElement("div");
        div.className = "letter-checkbox";
        div.innerHTML = `
            <input type="checkbox" 
                   id="${gridId}_${index}" 
                   ${letter.checked ? "checked" : ""}
                   onchange="this.dispatchEvent(new CustomEvent('letterToggle', { detail: { gridId: '${gridId}', index: ${index} }, bubbles: true }))">
            <label for="${gridId}_${index}">${letter.hangul}</label>
        `;
        grid.appendChild(div);
    });

    // Listen for toggle events
    grid.addEventListener("letterToggle", (e) => {
        const { gridId, index } = e.detail;
        const category = gridId.replace("Grid", "");
        letters[index].checked = !letters[index].checked;
    });
}

export function initSettings(hangulData) {
    loadSettingsFromStorage(hangulData);
    renderSettingsUI(hangulData);
}
