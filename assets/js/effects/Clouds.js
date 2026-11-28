
export function initClouds(options = {}) {
    const container = document.getElementById("clouds");

    if (!container) {
        console.error("Clouds container not found.");
        return;
    }

    const {
        count = 6,
        minDuration = 35,
        maxDuration = 70,
        minOpacity = 0.12,
        maxOpacity = 0.37,
        minScale = 0.7,
        maxScale = 1.4
    } = options;

    container.innerHTML = "";

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
        const cloud = document.createElement("div");

        const duration =
            Math.random() * (maxDuration - minDuration) + minDuration;

        const opacity =
            Math.random() * (maxOpacity - minOpacity) + minOpacity;

        const scale =
            Math.random() * (maxScale - minScale) + minScale;

        cloud.className = "cloud";

        cloud.style.top = `${Math.random() * 90}%`;
        cloud.style.left = "0";
        cloud.style.animationDuration = `${duration}s`;
        cloud.style.animationDelay = `${Math.random() * -duration}s`;
        cloud.style.opacity = opacity;
        cloud.style.transform = `scale(${scale})`;

        fragment.appendChild(cloud);
    }

    container.appendChild(fragment);
}
