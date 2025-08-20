// index.js

// Import necessary libraries
// 'inquirer' is used for interactive command-line prompts (like asking questions)
// 'chalk' is used for styling the text in the terminal (adding colors)
import inquirer from 'inquirer';
import chalk from 'chalk';

// --- Sentences for the Typing Test ---
// An array of strings that will be randomly chosen for the user to type.
const sentences = [
    "The quick brown fox jumps over the lazy dog.",
    "Pack my box with five dozen liquor jugs.",
    "How vexingly quick daft zebras jump!",
    "Programming is the art of telling a computer what to do.",
    "JavaScript is a versatile language for web development.",
    "The early bird catches the worm.",
    "A journey of a thousand miles begins with a single step.",
    "To be or not to be, that is the question.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts."
];

/**
 * Calculates the number of correct characters by comparing the original sentence with the user's input.
 * @param {string} original - The sentence the user was supposed to type.
 * @param {string} typed - The sentence the user actually typed.
 * @returns {number} The count of correctly typed characters.
 */
const calculateCorrectChars = (original, typed) => {
    let correct = 0;
    const shorterLength = Math.min(original.length, typed.length);
    for (let i = 0; i < shorterLength; i++) {
        if (original[i] === typed[i]) {
            correct++;
        }
    }
    return correct;
};


/**
 * The main game loop function. It handles one round of the typing test.
 */
const runTest = async () => {
    try {
        // 1. Select a random sentence from the array.
        const randomIndex = Math.floor(Math.random() * sentences.length);
        const sentenceToType = sentences[randomIndex];

        console.log(chalk.cyan('\nType the following sentence as quickly and accurately as you can:'));
        console.log(chalk.yellow.bold(`\n"${sentenceToType}"\n`));

        // 2. Record the start time right before the user is prompted to type.
        const startTime = new Date();

        // 3. Use inquirer to get the user's input.
        const { typedSentence } = await inquirer.prompt([
            {
                type: 'input',
                name: 'typedSentence',
                message: '>',
            },
        ]);

        // 4. Record the end time right after the user submits their input.
        const endTime = new Date();

        // 5. Calculate the results.
        const timeElapsedInSeconds = (endTime - startTime) / 1000;
        const timeElapsedInMinutes = timeElapsedInSeconds / 60;

        // WPM is calculated based on a standard of 5 characters per word.
        const wordsPerMinute = Math.round((typedSentence.length / 5) / timeElapsedInMinutes);

        // Accuracy calculation
        const correctCharacters = calculateCorrectChars(sentenceToType, typedSentence);
        const accuracy = (correctCharacters / sentenceToType.length) * 100;

        // 6. Display the results to the user.
        console.log(chalk.green('\n--- Test Complete! ---'));
        console.log(chalk.magenta(`Time: ${timeElapsedInSeconds.toFixed(2)} seconds`));
        console.log(chalk.blue(`Accuracy: ${accuracy.toFixed(2)}%`));
        console.log(chalk.yellow(`Your typing speed: ${wordsPerMinute} WPM`));
        console.log(chalk.green('----------------------\n'));

        // 7. Ask the user if they want to play again.
        askToPlayAgain();

    } catch (error) {
        console.error(chalk.red('An error occurred:'), error);
    }
};

/**
 * Asks the user if they want to start a new test or exit.
 */
const askToPlayAgain = async () => {
    const { choice } = await inquirer.prompt([
        {
            type: 'list',
            name: 'choice',
            message: 'What would you like to do next?',
            choices: ['Try another sentence', 'Exit'],
        },
    ]);

    if (choice === 'Try another sentence') {
        runTest(); // Start a new test
    } else {
        console.log(chalk.cyan('\nThanks for playing! Goodbye!\n'));
        process.exit(0); // Exit the application
    }
};

/**
 * The main function to start the application.
 */
const main = () => {
    console.clear();
    console.log(chalk.bold.inverse('\n Welcome to the Command-Line Typing Speed Test! \n'));
    runTest();
};

// Start the application
main();
