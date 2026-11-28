
import { story } from "../data/story.js";

export function initStoryScreen({ onPersonalMessage }) {
    const quoteScreen = document.getElementById("quoteScreen");
    const quoteText = document.getElementById("quoteText");
    const quoteSubtitle = document.getElementById("quoteSubtitle");
    const nextButton = document.getElementById("nextQuote");
    const personalButton = document.getElementById("personalMessage");
    const progressText = document.getElementById("storyProgress");
    const progressFill = document.getElementById("progressFill");
    const storyLabel = quoteScreen?.querySelector(".small-text");

    if (
        !quoteScreen ||
        !quoteText ||
        !quoteSubtitle ||
        !nextButton ||
        !personalButton
    ) {
        console.error("Story screen elements not found.");
        return;
    }

    let currentChapter = 0;
    let isAnimating = false;

    function updateProgress() {
        const total = story.length;
        const current = currentChapter + 1;

        if (progressText) {
            progressText.textContent =
                `${String(current).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
        }

        if (progressFill) {
            progressFill.style.width = `${(current / total) * 100}%`;
        }
    }

    function renderChapter(index) {
        if (index < 0 || index >= story.length || isAnimating) {
            return;
        }

        isAnimating = true;

        const chapter = story[index];

        quoteText.classList.remove("quote-pop");
        quoteSubtitle.classList.remove("quote-pop");

        quoteText.classList.add("chapter-exit");
        quoteSubtitle.classList.add("chapter-exit");

        setTimeout(() => {
            currentChapter = index;

            if (storyLabel) {
                storyLabel.textContent = chapter.label;
            }

            quoteText.textContent = chapter.title;
            quoteSubtitle.textContent = chapter.subtitle;
            nextButton.textContent = chapter.button;

            updateProgress();

            quoteText.classList.remove("chapter-exit");
            quoteSubtitle.classList.remove("chapter-exit");

            quoteText.classList.add("quote-pop");
            quoteSubtitle.classList.add("quote-pop");

            if (index === story.length - 1) {
                nextButton.textContent = "Read it again ♡";
            }

            isAnimating = false;

            document.dispatchEvent(
                new CustomEvent("story:chapterChanged", {
                    detail: {
                        chapter: currentChapter + 1,
                        total: story.length
                    }
                })
            );

        }, 300);
    }

    function showNextChapter() {
        if (isAnimating) return;

        if (currentChapter < story.length - 1) {
            renderChapter(currentChapter + 1);
        } else {
            renderChapter(0);
        }
    }

    function openPersonalMessage() {
        if (isAnimating) return;

        if (typeof onPersonalMessage === "function") {
            onPersonalMessage();
        }
    }

    nextButton.addEventListener("click", showNextChapter);

    personalButton.addEventListener("click", openPersonalMessage);

    updateProgress();

    renderChapter(0);

    return {
        next: showNextChapter,
        openPersonalMessage,
        getCurrentChapter: () => currentChapter + 1,
        getTotalChapters: () => story.length
    };
}
