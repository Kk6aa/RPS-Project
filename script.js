// get computer choice using math.random method and save it
// matching each random number with a choice 

let computerChoice;
function getComputerChoice(){

    let getComputerChoice = Math.floor(Math.random() * 3);
    switch(getComputerChoice){
        case 0:
            computerChoice = "paper";
            break;
        case 1:
            computerChoice = "rock";
            break;
        case 2:
            computerChoice = "scissors"
    }
    return computerChoice;
}

// get user choice using prompt and save it 
const newGame = document.querySelector(".new")
const rock = document.querySelector(".rock")
const paper = document.querySelector(".paper")
const scissors = document.querySelector(".scissors")
const display = document.querySelector(".display")
const rounds = document.querySelector(".round")
const finalResult = document.querySelector(".finalresult")
let computerScore = 0;
let userScore = 0;
let round = 1;

//the logic to play the entire game and declare the final winner


    function playRound(userChoice, computerChoice){
        switch(true){
            case (userChoice === computerChoice):
                display.textContent = `Tie! comptuer also chose ${computerChoice} ${userScore} - ${computerScore}`
                break;
            case (userChoice === "rock" && computerChoice === "scissors"):
            case (userChoice === "paper" && computerChoice === "rock"):
            case (userChoice === "scissors" && computerChoice === "paper"):
                userScore++;
                display.textContent = `Player wins! ${userChoice} beats ${computerChoice}. ${userScore} - ${computerScore}`
                break;
            default:
                computerScore++;
                display.textContent = `Computer wins! ${computerChoice} beats ${userChoice}. ${userScore} - ${computerScore}`   
        }


    // for (let i = 0; i < 5; i++){
    //     const userSelection = getUserChoice();
    //     playRound(userSelection, computerSelection);
    //     rounds.textContent = `Round ${round}`
    //     round++
    // }
    // if(userScore > computerScore){
    //     finalResult.textContent = `FINAL RESULT is ${userScore} - ${computerScore}. player wins the game`
    // } else {
    //     finalResult.textContent = `FINAL RESULT is ${userScore} - ${computerScore}. computer wins the game`
    // }
}

function getUserChoice(userChoice){

    if (round > 5) return;
    const computerSelection = getComputerChoice();
    playRound(userChoice, computerSelection);
    rounds.textContent = `Round ${round}`;
    if (round === 5) {
        if (userScore > computerScore) {
            finalResult.textContent = `FINAL RESULT is ${userScore} - ${computerScore}. Player wins the game!`;
        } else if (computerScore > userScore) {
            finalResult.textContent = `FINAL RESULT is ${userScore} - ${computerScore}. Computer wins the game!`;
        } else {
            finalResult.textContent = `FINAL RESULT is ${userScore} - ${computerScore}. It's a total tie!`;
        }
    }
    
    round++;
}

function resetGame() {
     computerScore = 0;
     userScore = 0;
     round = 1;

     display.textContent = " "
     rounds.textContent = " "
     finalResult.textContent = " "
}

rock.addEventListener("click", () => getUserChoice("rock"))
paper.addEventListener("click", () => getUserChoice("paper"))
scissors.addEventListener("click", () => getUserChoice("scissors"))
newGame.addEventListener("click", resetGame);
