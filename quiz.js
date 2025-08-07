// Function to check the user's answer
function checkAnswer() {
    // 1. Define the correct answer
    const correctAnswer = "4";

    // 2. Retrieve the user's selected answer
    const selectedAnswer = document.querySelector('input[name="quiz"]:checked');
    let userAnswer = '';
    if (selectedAnswer) {
        userAnswer = selectedAnswer.value;
    }

    // 3. Get the feedback element
    const feedback = document.getElementById('feedback');

    // 4. Compare the answers and provide feedback
    if (userAnswer === correctAnswer) {
        feedback.textContent = "Correct! Well done.";
    } else {
        feedback.textContent = "That's incorrect. Try again!";
    }
}

// 5. Add an event listener to the submit button
const submitButton = document.getElementById('submit-answer');
submitButton.addEventListener('click', checkAnswer);