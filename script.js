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

// declare players score 

let computerScore = 0;
let userScore = 0;

// provide the game logic decide a winner 



//play the game 

// announce the winner 