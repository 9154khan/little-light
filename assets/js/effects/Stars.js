
export function initStars(options = {}) {
    const container = document.getElementById("stars");

    if (!container) {
        console.error("Stars container not found.");
        return;
    }

    const {
        count = 130,
        minSize = 1,
        maxSize = 3,
        minDuration = 2,
        maxDuration = 5
    } = options;

    const fragment = document.createDocumentFragment();

    container.innerHTML = "";

    for (let i = 0; i < count; i++) {
        const star = document.createElement("span");

        const size = Math.random() * (maxSize - minSize) + minSize;
        const duration = Math.random() * (maxDuration - minDuration) + minDuration;

        star.className = "twinkle-star";

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.opacity = `${Math.random() * 0.7 + 0.2}`;
        star.style.animationDelay = `${Math.random() * 4}s`;
        star.style.animationDuration = `${duration}s`;

        fragment.appendChild(star);
    }

    container.appendChild(fragment);
}
