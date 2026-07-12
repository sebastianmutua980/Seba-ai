const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const newChat = document.getElementById("newChat");

function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = "message " + type;
    div.innerHTML = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
    const message = input.value.trim();

    if (message === "") return;

    addMessage(message, "user");
    input.value = "";

    addMessage("⏳ Seba AI is thinking...", "ai");

    try {

        const response = await fetch("YOUR_CLOUDFLARE_WORKER_URL", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        chatBox.lastChild.remove();

        addMessage(data.reply, "ai");

    } catch (err) {

        chatBox.lastChild.remove();

        addMessage("❌ Unable to reach Seba AI.", "ai");

    }
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress", function(e) {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

newChat.addEventListener("click", function() {
    chatBox.innerHTML = `
    <div class="ai message">
    👋 Hello! I'm <b>Seba AI</b>.<br><br>
    Ask me anything.
    </div>`;
});
