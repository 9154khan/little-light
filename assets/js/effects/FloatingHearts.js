
export function initFloatingHearts(options = {}) {
    const container = document.getElementById("floatingHearts");

    if (!container) {
        console.error("Floating hearts container not found.");
        return null;
    }

    const {
        symbols = ["♡", "♥", "✧", "✨", "୨୧"],
        defaultAmount = 12,
        minSize = 14,
        maxSize = 34,
        minDuration = 6,
        maxDuration = 11
    } = options;

    function createHearts(amount = defaultAmount) {
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < amount; i++) {
            const heart = document.createElement("span");

            const size = Math.random() * (maxSize - minSize) + minSize;
            const duration = Math.random() * (maxDuration - minDuration) + minDuration;
            const symbol = symbols[Math.floor(Math.random() * symbols.length)];

            heart.className = "floating-heart";
            heart.textContent = symbol;

            heart.style.left = `${Math.random() * 100}%`;
            heart.style.fontSize = `${size}px`;
            heart.style.animationDuration = `${duration}s`;
            heart.style.animationDelay = `${Math.random() * 2}s`;
            heart.style.setProperty(
                "--drift",
                `${Math.random() * 100 - 50}px`
            );

            heart.addEventListener("animationend", () => {
                heart.remove();
            }, { once: true });

            fragment.appendChild(heart);
        }

        container.appendChild(fragment);
    }

    function clearHearts() {
        container.innerHTML = "";
    }

    document.addEventListener("story:chapterChanged", () => {
        createHearts(8);
    });

    document.addEventListener("rating:selected", () => {
        createHearts(15);
    });

    window.createHearts = createHearts;

    return {
        createHearts,
        clearHearts
    };
}
