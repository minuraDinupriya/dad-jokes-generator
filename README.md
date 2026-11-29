# Dad Jokes Generator

A small vanilla JavaScript app that fetches random dad jokes and lets you copy them to your clipboard.

The generator tries the public icanhazdadjoke API for each joke. After a 3.5-second timeout, a request error, or an invalid response, it draws from a bundled collection of 32 jokes. The fallback deck shows each joke once per shuffled round. Once the page has loaded, it can keep serving local jokes if you lose your connection. It tries the API again on your next request. [API documentation](https://icanhazdadjoke.com/api)

## Run locally

With Python 3 installed, run this command from the project directory. It serves the static files over HTTP so the browser can load the JavaScript modules.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). The same files can be served by any static host, including GitHub Pages.

## Run tests

With Node.js 20 or newer installed, run the built-in test runner.

```sh
node --test
```

`asset/js/joke-source.js` handles the API request and fallback. `asset/js/joke-deck.js` shuffles the collection from `asset/js/jokes.js`. `asset/js/app.js` connects the joke source to the page and the browser clipboard.
