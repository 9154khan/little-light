
export function initThankYouPopup({ onClose }) {
    const popup = document.getElementById("thankYouPopup");
    const heading = document.getElementById("thankYouHeading");
    const message = document.getElementById("thankYouText");
    const closeButton = document.getElementById("closePopup");
    const form = document.getElementById("visitorMessageForm");
    const textarea = document.getElementById("visitorMessage");
    const submitButton = document.getElementById("sendMessageButton");
    const formMessage = document.getElementById("formMessage");
    const signature = popup?.querySelector(".thank-you-sign");

    if (!popup || !heading || !message || !closeButton || !form || !textarea || !submitButton || !formMessage) {
        console.error("Thank you popup elements not found.");
        return;
    }

    heading.textContent = "One little question ♡";
    message.textContent = "Would you like to tell me something? I'd love to hear from you.";
    
    if (signature) {
        signature.textContent = "With a little love, always ♡";
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const visitorMessage = textarea.value.trim();

        if (!visitorMessage) {
            formMessage.textContent = "Please write a little message first. ♡";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending... ♡";
        formMessage.textContent = "";

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json"
                }
            });

            if (!response.ok) {
                throw new Error("Message submission failed.");
            }

            heading.textContent = "Your message made my day! ♡";
            message.textContent = "Thank you for taking a moment to write to me. Your words mean a lot.";
            textarea.value = "";
            textarea.hidden = true;
            submitButton.hidden = true;
            formMessage.textContent = "Message sent successfully! ✨";

            if (signature) {
                signature.textContent = "Sending you a little happiness ♡";
            }

            if (typeof window.createHearts === "function") {
                window.createHearts(15);
            }
        } catch (error) {
            formMessage.textContent = "Oops! Something went wrong. Please try again. ♡";
            submitButton.disabled = false;
            submitButton.textContent = "Try Again ♡";
        }
    });

    closeButton.addEventListener("click", () => {
        if (typeof onClose === "function") {
            onClose();
        }
    });

    return {
        resetForm: () => {
            form.reset();
            textarea.hidden = false;
            submitButton.hidden = false;
            submitButton.disabled = false;
            submitButton.textContent = "Send Message ♡";
            formMessage.textContent = "";
            heading.textContent = "One little question ♡";
            message.textContent = "Would you like to tell me something? I'd love to hear from you.";

            if (signature) {
                signature.textContent = "With a little love, always ♡";
            }
        }
    };
}
