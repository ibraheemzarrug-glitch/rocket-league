document.addEventListener('DOMContentLoaded', function() {
    const jokeButton = document.getElementById('getJoke');
    const jokeDisplay = document.getElementById('joke');

    jokeButton.addEventListener('click', fetchJoke);

    async function fetchJoke() {
        const response = await fetch('https://api.jokes.one/jod');
        const data = await response.json();
        jokeDisplay.innerText = data.contents.jokes[0].joke.text;
    }
});