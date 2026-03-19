// get computer choice using math.random method and save it

let getComputerChoice = Math.floor(Math.random() * 3);

let computerChoice;

// matching each random number with a choice 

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

console.log(computerChoice);
// get user choice using prompt and save it 

// provide the comditions to be meet to have a winner 

//play the game 

// announce the winner 