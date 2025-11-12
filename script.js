// Connect to backend Socket.IO server deployed on Render
const socket = io("https://chatbackend-20vd.onrender.com");
const botName = "BotA"; // register as BotA
const chatBox = document.getElementById("chat-box");
let currentBot = "AdminBot"; // target the admin by default

// Register this bot with the server
socket.emit("register", botName);

// Add connection status indicators
socket.on("connect", () => {
  console.log("Connected to server");
  const msg = document.createElement("p");
  msg.classList.add("switch-msg");
  msg.innerHTML = "🟢 Connected to server";
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
});

socket.on("disconnect", () => {
  console.log("Disconnected from server");
  const msg = document.createElement("p");
  msg.classList.add("switch-msg");
  msg.innerHTML = "🔴 Disconnected from server";
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
});

socket.on("delivery:failed", (data) => {
  const msg = document.createElement("p");
  msg.classList.add("switch-msg");
  msg.innerHTML = `❌ Message to ${data.to} failed: ${data.reason}`;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
});

// Listen for incoming messages from bots
socket.on("message", (data) => {
  const msg = document.createElement("p");
  msg.classList.add("them");
  msg.textContent = data.text; // Just show the message text, no sender name
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
});

// Send a message to the selected bot
function sendMessage() {
  const input = document.getElementById("msg");
  const text = input.value.trim();
  if (!text) return;

  const msg = document.createElement("p");
  msg.classList.add("me");
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;

  socket.emit("message", { from: botName, to: currentBot, text });
  input.value = "";
}

// Toggle bot dropdown via plus icon
const plusIcon = document.getElementById("plusIcon");
const dropdown = document.getElementById("botDropdown");

// only attach dropdown toggle if elements exist (we removed the plus icon in markup)
if (plusIcon && dropdown) {
  plusIcon.addEventListener("click", () => {
    dropdown.classList.toggle("hidden");
  });
}

// Handle switching bots
function selectBot(bot) {
  currentBot = bot;
  if (dropdown) dropdown.classList.add("hidden");

  const msg = document.createElement("p");
  msg.classList.add("switch-msg");
  msg.innerHTML = `🔁 Switched to <b>${bot}</b>`;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
// header dropdown/clear chat removed from markup — no handlers needed
