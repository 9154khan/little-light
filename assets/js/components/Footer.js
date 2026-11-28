
export function initFooter() {
    const footerMessages = {
        welcome: "made with a little love ✨",
        story: "you matter more than you know ♡",
        personal: "always remember your worth ♡",
        thankYou: "sending you a little love ✨"
    };

    const footerElements = document.querySelectorAll(".footer");

    if (!footerElements.length) {
        console.error("Footer elements not found.");
        return null;
    }

    function update(screen) {
        const message = footerMessages[screen];

        if (!message) return;

        footerElements.forEach((footer) => {
            footer.textContent = message;
        });
    }

    function reset() {
        update("welcome");
    }

    document.addEventListener("story:chapterChanged", () => {
        update("story");
    });

    return {
        update,
        reset
    };
}
