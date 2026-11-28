const conversation = document.getElementById("conversation");
const statusEl = document.getElementById("status");
const micBtn = document.getElementById("micBtn");
const input = document.getElementById("messageInput");
const form = document.getElementById("chatForm");

function addBubble(text, who) {
  const el = document.createElement("div");
  el.className = `bubble ${who}`;
  el.textContent = text;
  conversation.appendChild(el);
  conversation.scrollTop = conversation.scrollHeight;
}
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = /[\u0900-\u097F]/.test(text) ? "hi-IN" : "en-IN";
  utterance.rate = 0.96;
  utterance.pitch = 1.12;
  window.speechSynthesis.speak(utterance);
}
async function sendMessage(message) {
  const clean = message.trim();
  if (!clean) return;
  addBubble(clean, "user");
  input.value = "";
  statusEl.textContent = "RAKHI सोच रही है…";
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: clean })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "अभी जवाब नहीं मिल पाया।");
    addBubble(data.answer, "rakhi");
    speak(data.answer);
    statusEl.textContent = "तैयार हूँ…";
  } catch (error) {
    addBubble(error.message, "rakhi");
    statusEl.textContent = "कनेक्शन में समस्या";
  }
}
form.addEventListener("submit", event => {
  event.preventDefault();
  sendMessage(input.value);
});
document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt));
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  const recognition = new SpeechRecognition();
  recognition.lang = "hi-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => {
    micBtn.classList.add("listening");
    statusEl.textContent = "सुन रही हूँ… बोलो दोस्त";
  };
  recognition.onend = () => micBtn.classList.remove("listening");
  recognition.onerror = event => {
    micBtn.classList.remove("listening");
    statusEl.textContent = event.error === "not-allowed" ? "माइक की अनुमति दें।" : "आवाज़ समझ नहीं आई, फिर कोशिश करें।";
  };
  recognition.onresult = event => sendMessage(event.results[0][0].transcript);
  micBtn.addEventListener("click", () => {
    try { recognition.start(); } catch { statusEl.textContent = "एक पल रुककर फिर माइक दबाएँ।"; }
  });
} else {
  micBtn.addEventListener("click", () => {
    statusEl.textContent = "इस ब्राउज़र में voice input उपलब्ध नहीं है। Chrome में खोलकर देखें या टाइप करें।";
  });
}

let installPrompt;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  const btn = document.getElementById("installBtn");
  btn.hidden = false;
  btn.addEventListener("click", async () => {
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    btn.hidden = true;
  }, { once: true });
});
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(()=>{}));
