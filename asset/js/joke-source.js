const jokeUrl = "https://icanhazdadjoke.com/";
const timeoutMs = 3500;

export function createJokeSource(nextLocalJoke, fetchJoke = globalThis.fetch) {
    return async function getJoke() {
        try {
            const response = await fetchJoke(jokeUrl, {
                headers: { Accept: "application/json" },
                signal: AbortSignal.timeout(timeoutMs),
            });

            if (response.ok) {
                const data = await response.json();
                const joke = typeof data?.joke === "string" ? data.joke.trim() : "";

                if (joke) {
                    return { setup: joke, punchline: "" };
                }
            }
        } catch {
            // Network, timeout, and JSON errors all use the same fallback.
        }

        return nextLocalJoke();
    };
}
