
export function initSparkles(options = {}) {
    const {
        symbols = ["✧", "♡", "✨", "⋆", "♥"],
        duration = 1000,
        maxSparkles = 25
    } = options;

    let activeSparkles = 0;

    function createSparkle(x, y) {
        if (activeSparkles >= maxSparkles) return;

        const sparkle = document.createElement("span");

        const symbol = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        sparkle.className = "click-sparkle";
        sparkle.textContent = symbol;

        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        sparkle.style.setProperty(
            "--sparkle-x",
            `${Math.random() * 60 - 30}px`
        );

        document.body.appendChild(sparkle);

        activeSparkles++;

        sparkle.addEventListener("animationend", () => {
            sparkle.remove();
            activeSparkles--;
        }, { once: true });

        setTimeout(() => {
            if (sparkle.isConnected) {
                sparkle.remove();
                activeSparkles--;
            }
        }, duration + 200);
    }

    function handleClick(event) {
        if (event.target.closest("button")) return;

        createSparkle(event.clientX, event.clientY);
    }

    document.addEventListener("click", handleClick);

    return {
        createSparkle,
        destroy() {
            document.removeEventListener("click", handleClick);

            document.querySelectorAll(".click-sparkle").forEach((sparkle) => {
                sparkle.remove();
            });

            activeSparkles = 0;
        }
    };
}