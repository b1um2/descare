const sendButton = document.getElementById("send-message-button");
const messageTextbox = document.getElementById("message-text-box");
const viewport = document.getElementById("viewport");

var messageId = 0;

function createMessageBubble(messageId, textContent) {
    const messageBubble = document.createElement("div");
    messageBubble.id = "message-" + messageId;
    messageBubble.classList.add('message-bubble');

    const messageContent = document.createTextNode(textContent);
    messageBubble.appendChild(messageContent);

    viewport.appendChild(messageBubble);
}

function sendMessage() {
    if (messageTextbox.value.trim() !== "") {
        createMessageBubble(messageId++, messageTextbox.value);
        messageTextbox.value = "";
    }
}

sendButton.addEventListener("click", sendMessage);

messageTextbox.addEventListener("keypress", (key) => {
    if (key.key == "Enter") {
        sendMessage();
    }
});