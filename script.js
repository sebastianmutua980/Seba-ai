const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");

function addMessage(text, sender) {
    const div = document.createElement("div");
    div.className = "ai-message";
    div.innerHTML = `<b>${sender}:</b><br>${text}`;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.onclick = async () => {
    const message = userInput.value.trim();

    if (!message) return;

    addMessage(message, "You");
    userInput.value = "";

    try {
        const response = await fetch("https://sebaai.sebastianmutua580.workers.dev/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        addMessage(data.reply || "No response.", "Seba AI");
    } catch (err) {
        addMessage("Error connecting to AI.", "Seba AI");
    }
};
