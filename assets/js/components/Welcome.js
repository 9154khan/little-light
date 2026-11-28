
export function initWelcome({ onStart }) {
    const welcome = document.getElementById("welcome");
    const startButton = document.getElementById("startButton");

    if (!welcome || !startButton) {
        console.error("Welcome component elements not found.");
        return;
    }

    let started = false;

    startButton.addEventListener("click", () => {
        if (started) return;

        started = true;
        startButton.disabled = true;

        if (typeof onStart === "function") {
            onStart();
        }
    });
}
