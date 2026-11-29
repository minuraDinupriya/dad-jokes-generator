export function createJokeDeck(jokes, random = Math.random) {
    if (jokes.length === 0) {
        throw new RangeError("A joke deck needs at least one joke.");
    }

    const collection = [...jokes];
    let remaining = [];
    let lastJoke;

    return function nextJoke() {
        if (remaining.length === 0) {
            remaining = [...collection];

            // Fisher–Yates shuffle: place one randomly chosen joke at a time.
            for (let index = remaining.length - 1; index > 0; index -= 1) {
                const swapIndex = Math.floor(random() * (index + 1));
                [remaining[index], remaining[swapIndex]] = [remaining[swapIndex], remaining[index]];
            }

            const nextIndex = remaining.length - 1;
            if (nextIndex > 0 && remaining[nextIndex] === lastJoke) {
                const swapIndex = Math.floor(random() * nextIndex);
                [remaining[nextIndex], remaining[swapIndex]] = [remaining[swapIndex], remaining[nextIndex]];
            }
        }

        lastJoke = remaining.pop();
        return lastJoke;
    };
}
