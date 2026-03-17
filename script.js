function startGame() {
    const randomNumber = Math.floor(Math.random () * 10) + 1;
    const maxAttemps = 3;
    for (let i = 0; i < maxAttemps; i++) {
        const userGuess = prompt("Guess a number between 1 and 10:");
        if (userGuess == randomNumber) {
            alert("Congratulations! You guessed the number: " + randomNumber);
            return;
        } else if (userGuess < randomNumber) {
            alert("Too low! " + (maxAttemps - (i+1)) + " attempts Left.");
        } else {
            alert("Too high! " + (maxAttemps - (i+1)) + " attempts Left.");
        }
    }
    alert("Game Over! The correct number was: " + randomNumber);
}