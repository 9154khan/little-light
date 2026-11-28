
export function initProgressBar(totalChapters = 5) {
    const progressText = document.getElementById("storyProgress");
    const progressFill = document.getElementById("progressFill");

    if (!progressText || !progressFill) {
        console.error("Progress bar elements not found.");
        return null;
    }

    function update(currentChapter) {
        const current = Math.max(
            1,
            Math.min(currentChapter, totalChapters)
        );

        const percentage = (current / totalChapters) * 100;

        progressText.textContent =
            `${String(current).padStart(2, "0")} / ${String(totalChapters).padStart(2, "0")}`;

        progressFill.style.width = `${percentage}%`;

        progressFill.setAttribute("aria-valuenow", percentage);
    }

    function reset() {
        update(1);
    }

    update(1);

    return {
        update,
        reset
    };
}
