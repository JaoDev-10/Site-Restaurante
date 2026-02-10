document.addEventListener("DOMContentLoaded", () => {
    const chatbotToggler = document.querySelector(".chatbot-toggler");
    const chatInput = document.querySelector(".chatbot .chat-input textarea");
    const sendChatBtn = document.querySelector(".chatbot .chat-input span");
    const chatbox = document.querySelector(".chatbot .chatbox");
    const body = document.body;

    let userMessage;

    const createChatLi = (message, className) => {
        const chatLi = document.createElement("li");
        chatLi.classList.add("chat", className);
        // Substitui quebras de linha por <br> para exibição correta no HTML
        const formattedMessage = message.replace(/\n/g, '<br>');
        let chatContent = `<p>${formattedMessage}</p>`;
        chatLi.innerHTML = chatContent;
        return chatLi;
    }

    const generateResponse = (incomingChatLi) => {
        const API_URL = "http://127.0.0.1:5000/chat"; // URL do seu backend Flask
        const messageElement = incomingChatLi.querySelector("p");

        const requestOptions = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: userMessage
            })
        }

        fetch(API_URL, requestOptions).then(res => res.json()).then(data => {
            messageElement.innerHTML = data.reply.replace(/\n/g, '<br>');
        }).catch(() => {
            messageElement.textContent = "Opa, meu bem. Parece que o fogão a lenha deu uma falhada aqui. Tente de novo daqui a pouco.";
        }).finally(() => chatbox.scrollTo(0, chatbox.scrollHeight));
    }

    const handleChat = () => {
        userMessage = chatInput.value.trim();
        if(!userMessage) return;
        
        chatInput.value = "";
        chatInput.style.height = `55px`;

        chatbox.appendChild(createChatLi(userMessage, "outgoing"));
        chatbox.scrollTo(0, chatbox.scrollHeight);

        setTimeout(() => {
            const incomingChatLi = createChatLi("Digitando...", "incoming");
            chatbox.appendChild(incomingChatLi);
            chatbox.scrollTo(0, chatbox.scrollHeight);
            generateResponse(incomingChatLi);
        }, 600);
    }

    // Ajusta a altura do textarea dinamicamente
    chatInput.addEventListener("input", () => {
        chatInput.style.height = `55px`;
        chatInput.style.height = `${chatInput.scrollHeight}px`;
    });

    sendChatBtn.addEventListener("click", handleChat);
    chatInput.addEventListener("keydown", (e) => {
        if(e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleChat();
        }
    });
    if (chatbotToggler) {
        chatbotToggler.addEventListener("click", () => body.classList.toggle("show-chatbot"));
    }
});