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

let userChoice;
function getUserChoice(){

    let getUserChoice = prompt("Enter your choice:").toLowerCase();
    if(getUserChoice === "paper" || getUserChoice === "rock" || getUserChoice === "scissors"){
        return userChoice = getUserChoice;
     } else {
         console.log("please Enter valid choice")
     }
}

//the logic to play the entire game and declare the final winner
function playGame(){

    let computerScore = 0;
    let userScore = 0;
    let round = 1;

    function playRound(userChoice, computerChoice){
        switch(true){
            case (userChoice === computerChoice):
                console.log(`Tie! comptuer also chose ${computerChoice} ${userScore} - ${computerScore}`);
                break;
            case (userChoice === "rock" && computerChoice === "scissors"):
            case (userChoice === "paper" && computerChoice === "rock"):
            case (userChoice === "scissors" && computerChoice === "paper"):
                userScore++;
                console.log(`Player wins! ${userChoice} beats ${computerChoice}. ${userScore} - ${computerScore}`);
                
                break;
            default:
                computerScore++;
                console.log(`Computer wins! ${computerChoice} beats ${userChoice}. ${userScore} - ${computerScore}`);
                
        }
    }

    for (let i = 0; i < 5; i++){
        const userSelection = getUserChoice();
        const computerSelection = getComputerChoice();
        playRound(userSelection, computerSelection);
        console.log(`Round ${round}`);
        round++
    }
    if(userScore > computerScore){
        console.log(`FINAL RESULT is ${userScore} - ${computerScore}. player wins the game`)
    } else {
        console.log(`FINAL RESULT is ${userScore} - ${computerScore}. computer wins the game`)
    }
}

playGame();