const quoteBtn = document.getElementById("quoteBtn");
const quoteText = document.getElementById("quoteText");
const authorText = document.getElementById("authorText");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// Reliable public API (no auth required)
const API_URL = "https://dummyjson.com/quotes/random";

async function fetchQuote() {
    loading.style.display = "block";
    error.textContent = "";
    authorText.textContent = "";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        quoteText.textContent = `"${data.quote}"`;
        authorText.textContent = `— ${data.author}`;

    } catch (err) {
        error.textContent = "Unable to load quote. Please try again.";
        quoteText.textContent = "";
    } finally {
        loading.style.display = "none";
    }
}

quoteBtn.addEventListener("click", fetchQuote);
