const askBtn = document.getElementById("askBtn");
const questionInput = document.getElementById("question");
const responseDiv = document.getElementById("response");
const loader = document.getElementById("loader");

async function askQuestion() {
    const question = questionInput.value.trim();

    if (question.length === 0) {
        responseDiv.innerText = "Please enter a question.";
        responseDiv.style.color = "#b00020";
        return;
    }

    // UI state: loading
    loader.classList.remove("hidden");
    responseDiv.innerText = "";
    responseDiv.style.color = "#333";
    askBtn.disabled = true;
    askBtn.innerText = "Asking...";

    try {
        const response = await fetch("/api/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(question)
        });

        if (!response.ok) {
            throw new Error("Backend error");
        }

        const answer = await response.text();
        responseDiv.innerText = answer;

    } catch (error) {
        responseDiv.innerText =
            "Unable to get response right now. Please try again later.";
        responseDiv.style.color = "#b00020";
    } finally {
        // Reset UI state
        loader.classList.add("hidden");
        askBtn.disabled = false;
        askBtn.innerText = "Ask";
    }
}

// Button click
askBtn.addEventListener("click", askQuestion);

// Enter key support (better UX)
questionInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        askQuestion();
    }
});
