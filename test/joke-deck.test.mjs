import assert from "node:assert/strict";
import test from "node:test";
import { createJokeDeck } from "../asset/js/joke-deck.js";
import { jokes } from "../asset/js/jokes.js";

test("shuffles every joke into each cycle without mutating the collection", () => {
  const entries = Object.freeze(jokes.slice(0, 3));
  const lowRandomDeck = createJokeDeck(entries, () => 0);
  const highRandomDeck = createJokeDeck(entries, () => 0.999);

  const firstOrder = entries.map(() => lowRandomDeck());
  const secondOrder = entries.map(() => highRandomDeck());
  const nextCycle = entries.map(() => lowRandomDeck());

  for (const order of [firstOrder, secondOrder, nextCycle]) {
    assert.equal(new Set(order).size, entries.length);
    assert.ok(order.every((joke) => entries.includes(joke)));
  }

  assert.notDeepEqual(firstOrder, secondOrder);
});

test("avoids consecutive copies of the same joke when the next shuffle reverses the order", () => {
  const entries = jokes.slice(0, 2);
  let shuffleCalls = 0;
  const nextJoke = createJokeDeck(entries, () => (shuffleCalls++ === 0 ? 0 : 0.999));

  const first = nextJoke();
  const second = nextJoke();
  assert.notEqual(first, second);
  assert.equal(nextJoke(), first);
  assert.equal(nextJoke(), second);
});

test("returns the only joke in a single-joke deck", () => {
  const joke = jokes[0];
  const nextJoke = createJokeDeck([joke]);

  assert.equal(nextJoke(), joke);
  assert.equal(nextJoke(), joke);
});

test("rejects an empty collection when creating the deck", () => {
  assert.throws(() => createJokeDeck([]), RangeError);
});

test("bundles distinct jokes with both a setup and a punchline", () => {
  assert.ok(jokes.length > 1);
  const setups = new Set();

  for (const { setup, punchline } of jokes) {
    assert.equal(typeof setup, "string");
    assert.equal(typeof punchline, "string");
    assert.ok(setup.trim());
    assert.ok(punchline.trim());
    assert.ok(!setups.has(setup), `Duplicate joke: ${setup}`);
    setups.add(setup);
  }
});
