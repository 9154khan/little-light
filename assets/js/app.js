
import { initWelcome } from "./components/Welcome.js";
import { initStoryScreen } from "./components/StoryScreen.js";
import { initPersonalMessage } from "./components/PersonalMessage.js";
import { initThankYouPopup } from "./components/ThankYouPopup.js";
import { initProgressBar } from "./components/ProgressBar.js";
import { initFooter } from "./components/Footer.js";

import { initStars } from "./effects/Stars.js";
import { initClouds } from "./effects/Clouds.js";
import { initFloatingHearts } from "./effects/FloatingHearts.js";
import { initSparkles } from "./effects/Sparkles.js";

function initApp() {
    const welcome = document.getElementById("welcome");
    const quoteScreen = document.getElementById("quoteScreen");
    const personalScreen = document.getElementById("personalScreen");
    const thankYouPopup = document.getElementById("thankYouPopup");

    if (!welcome || !quoteScreen || !personalScreen || !thankYouPopup) {
        console.error("Application initialization failed: Required elements not found.");
        return;
    }

    initStars();
    initClouds();

    const floatingHearts = initFloatingHearts();
    initSparkles();

    const progressBar = initProgressBar(5);
    initFooter();

    initWelcome({
        onStart: () => {
            welcome.classList.add("hide");

            setTimeout(() => {
                quoteScreen.classList.add("show");
                quoteScreen.setAttribute("aria-hidden", "false");
            }, 650);
        }
    });

    initStoryScreen({
        onPersonalMessage: () => {
            quoteScreen.classList.remove("show");
            quoteScreen.setAttribute("aria-hidden", "true");

            setTimeout(() => {
                personalScreen.classList.add("show");
                personalScreen.setAttribute("aria-hidden", "false");
            }, 600);
        }
    });

    document.addEventListener("story:chapterChanged", (event) => {
        if (event.detail?.chapter) {
            progressBar.update(event.detail.chapter);
        }
    });

    initPersonalMessage({
        onComplete: () => {
            thankYouPopup.classList.add("show");
            thankYouPopup.setAttribute("aria-hidden", "false");

            if (typeof floatingHearts.createHearts === "function") {
                floatingHearts.createHearts(15);
            }
        }
    });

    initThankYouPopup({
        onClose: () => {
            thankYouPopup.classList.remove("show");
            thankYouPopup.setAttribute("aria-hidden", "true");
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp, { once: true });
} else {
    initApp();
}
