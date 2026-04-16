
// Import readline for user input
const readline = require("readline");

// Create interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const triviaQuiz = [
    {
        question: "Which is the largest continent in the world?",
        options: ["A. Africa", "B. Asia", "C. Europe", "D. Australia"],
        answer: "B"
    },
    {
        question: "Which is the highest mountain in the world?",
        options: ["A. Ruwenzori", "KIlimanjaro", "C. Everest", "D. Lhotse"],
        answer: "C"
    },
    {
        question: "Which is the largest ocean in the world?",
        options: ["A. Indian ocean", "B. Pacific ocean", "C. Atlantic ocean", "D. Arctic ocean"],
        answer: "B"
    },
    {
        question: "Which is the longest river in the world?",
        options: ["A. Amazon river", "B. Yangtze river", "C. Yellow river", "D. The Nile"],
        answer: "D"
    }
];

let currentQuestion = 0;
let score = 0;
const timeLimit = 15000;

// console.log(triviaQuiz)

function askQuestion(){
    if(currentQuestion >= triviaQuiz.length) {
        console.log("\n You have completed the trivia.");
        console.log(`Your score is: ${score}/${triviaQuiz.length}`);
        rl.close();
        return;
    };

    const t = triviaQuiz[currentQuestion];
    console.log("\n" + t.question);
    t.options.forEach(opt => console.log(opt));
    console.log(`${timeLimit/1000} seconds left.`);

    let answered = false;

    const timer = setTimeout(() => {
        if(!answered){
            console.log("\n Time is up,");
            console.log(`The answer is: ${t.answer}`);
            answered = true;
            currentQuestion++;
            askQuestion();
        }
    }, timeLimit);

    rl.question("Answer:", (input) => {
        if(answered) return;
        answered = true;
        clearTimeout(timer);

        if(input.toUpperCase() === t.answer) {
            console.log("Correct");
            score++;
        } else { 
            console.log(`Incorrect. The answer is ${t.answer}`);
        }

        currentQuestion++;
        askQuestion();
    });
    
}
askQuestion();


