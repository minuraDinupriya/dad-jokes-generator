import { createJokeDeck } from "./joke-deck.js";
import { createJokeSource } from "./joke-source.js";
import { jokes } from "./jokes.js";

const setup = document.querySelector("#joke-setup");
const punchline = document.querySelector("#joke-punchline");
const actions = document.querySelector("#joke-actions");
const nextButton = document.querySelector("#next-joke");
const nextButtonLabel = document.querySelector("#next-joke-label");
const copyButton = document.querySelector("#copy-joke");
const copyFeedback = document.querySelector("#copy-feedback");

const getJoke = createJokeSource(createJokeDeck(jokes));
let currentJoke;
let isLoading = false;

async function showJoke() {
    if (isLoading) {
        return;
    }

    isLoading = true;
    nextButton.setAttribute("aria-disabled", "true");
    nextButtonLabel.textContent = "Finding a joke…";

    currentJoke = await getJoke();
    setup.textContent = currentJoke.setup;
    punchline.textContent = currentJoke.punchline;
    punchline.hidden = !currentJoke.punchline;
    copyFeedback.textContent = "";
    copyButton.disabled = false;

    nextButtonLabel.textContent = "Tell me another";
    nextButton.removeAttribute("aria-disabled");
    isLoading = false;
}

async function copyJoke() {
    const joke = currentJoke;
    let message = "Joke copied!";

    try {
        const text = joke.punchline ? `${joke.setup}\n${joke.punchline}` : joke.setup;
        await navigator.clipboard.writeText(text);
    } catch {
        message = "Couldn’t copy. Select the joke to copy it manually.";
    }

    if (joke === currentJoke) {
        copyFeedback.textContent = message;
    }
}

nextButton.addEventListener("click", showJoke);
copyButton.addEventListener("click", copyJoke);
setup.textContent = "Finding a joke…";
actions.hidden = false;
showJoke();
