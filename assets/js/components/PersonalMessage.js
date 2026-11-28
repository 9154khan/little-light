
import { personalMessage } from "../data/story.js";

export function initPersonalMessage({ onComplete }) {
    const personalScreen = document.getElementById("personalScreen");
    const personalText = document.getElementById("personalText");
    const thankYouButton = document.getElementById("thankYouButton");

    if (!personalScreen || !personalText || !thankYouButton) {
        console.error("Personal message component elements not found.");
        return;
    }

    const heading = personalScreen.querySelector("h2");
    const label = personalScreen.querySelector(".small-text");

    if (heading) {
        heading.innerHTML = "A little note<br><span>for you</span>";
    }

    if (label) {
        label.textContent = personalMessage.label;
    }

    personalText.textContent = personalMessage.message;
    thankYouButton.textContent = personalMessage.button;

    let completed = false;

    thankYouButton.addEventListener("click", () => {
        if (completed) return;

        completed = true;
        thankYouButton.disabled = true;

        if (typeof onComplete === "function") {
            onComplete();
        }
    });
}
