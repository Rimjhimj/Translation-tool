const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const languageSelect = document.getElementById("language");
const translateBtn = document.getElementById("translateBtn");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");
const themeToggle = document.getElementById("themeToggle");

translateBtn.addEventListener("click", translateText);
copyBtn.addEventListener("click", copyText);
speakBtn.addEventListener("click", speakText);
themeToggle.addEventListener("click", toggleTheme);

// 💬 Press Enter to Translate (Shift+Enter → new line)
inputText.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        translateText();
    }
});

// 🌐 FREE WORKING TRANSLATION API (No Key, No Error)
async function translateText() {
    const text = inputText.value.trim();
    const targetLang = languageSelect.value;

    if (!text) {
        outputText.innerText = "⚠️ Please type something!";
        return;
    }

    outputText.innerText = "⏳ Translating...";

    try {
        const res = await fetch("https://lingva.ml/api/v1/auto/" + targetLang + "/" + encodeURIComponent(text));
        const data = await res.json();
        outputText.innerText = data.translation || "❌ Translation failed.";
    } catch (error) {
        console.error(error);
        outputText.innerText = "⚠️ Error connecting to translation service.";
    }
}

// 📋 Copy Button
function copyText() {
    if (!outputText.innerText) return alert("⚠️ Nothing to copy!");
    navigator.clipboard.writeText(outputText.innerText);
    alert("✅ Translated text copied!");
}

// 🔊 Speak Button
function speakText() {
    if (!outputText.innerText) return;
    const msg = new SpeechSynthesisUtterance(outputText.innerText);
    msg.lang = languageSelect.value;
    speechSynthesis.speak(msg);
}

// 🌙 Toggle Theme
function toggleTheme() {
    document.body.classList.toggle("dark"); // ✅ matches your CSS now
    const icon = themeToggle.querySelector("i");
    if (document.body.classList.contains("dark")) {
        icon.classList.replace("fa-moon", "fa-sun");
    } else {
        icon.classList.replace("fa-sun", "fa-moon");
    }
}
