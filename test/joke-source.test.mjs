import assert from "node:assert/strict";
import test from "node:test";
import { createJokeSource } from "../asset/js/joke-source.js";

const localJoke = {
  setup: "Why couldn't the bicycle stand up?",
  punchline: "It was two-tired.",
};

test("requests a JSON joke and trims it without drawing a local joke", async () => {
  let request;
  const nextJoke = createJokeSource(
    () => assert.fail("A successful response should not draw a local joke"),
    async (url, options) => {
      request = { url, options };
      return Response.json({ joke: "  A rounded answer is pointless. \n" });
    },
  );

  assert.deepEqual(await nextJoke(), {
    setup: "A rounded answer is pointless.",
    punchline: "",
  });
  assert.equal(request.url, "https://icanhazdadjoke.com/");
  assert.equal(new Headers(request.options.headers).get("Accept"), "application/json");
  assert.ok(request.options.signal instanceof AbortSignal);
});

const failures = [
  [
    "an unsuccessful HTTP status",
    async () => Response.json({ joke: "Try again later." }, { status: 429 }),
  ],
  ["a network rejection", () => Promise.reject(new TypeError("Network unavailable"))],
  ["malformed JSON", async () => new Response("{")],
  ["a missing joke", async () => Response.json({})],
  ["a non-string joke", async () => Response.json({ joke: 42 })],
  ["a blank joke", async () => Response.json({ joke: " \n " })],
  ["a null JSON response", async () => Response.json(null)],
];

for (const [failure, fetchJoke] of failures) {
  test(`draws a local joke after ${failure}`, async () => {
    const nextJoke = createJokeSource(() => localJoke, fetchJoke);

    assert.equal(await nextJoke(), localJoke);
  });
}

test("tries the API again after serving a local joke", async () => {
  let requests = 0;
  let localDraws = 0;
  const nextJoke = createJokeSource(
    () => {
      localDraws += 1;
      return localJoke;
    },
    async () => {
      requests += 1;
      if (requests === 1) return new Response(null, { status: 503 });
      return Response.json({ joke: "I only know 25 letters of the alphabet. I don't know y." });
    },
  );

  assert.equal(await nextJoke(), localJoke);
  assert.deepEqual(await nextJoke(), {
    setup: "I only know 25 letters of the alphabet. I don't know y.",
    punchline: "",
  });
  assert.equal(requests, 2);
  assert.equal(localDraws, 1);
});
