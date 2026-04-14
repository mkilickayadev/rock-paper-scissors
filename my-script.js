        //LET CREATE BUTTONS
const buttons = document.createElement("div");
        //let create "rock" button
const rockButton = document.createElement("button");
rockButton.textContent = "Rock";
rockButton.id = "rock";
buttons.appendChild(rockButton);
        //let create "paper" button
const paperButton = document.createElement("button");
paperButton.textContent = "Paper";
paperButton.id = "paper";
buttons.appendChild(paperButton);
        //let create "scissors" button
const scissorsButton = document.createElement("button");
scissorsButton.textContent = "Scissors";
scissorsButton.id = "scissors";
buttons.appendChild(scissorsButton);
        //append buttons to document.body
document.body.appendChild(buttons);
        // "click event"
buttons.addEventListener("click", playRound);
/////////////////////////////////////////////////////////////////////////////////////////////////////////////
//LET DEFINE GLOBAL VARIABLES
let userScore = 0;
let computerScore = 0;
/////////////////////////////////////////////////////////////////////////////////////////////////////////////
            //LET CREATE SCORE TABLE
let score = document.createElement("div");
            //title of score table
let paraTitle = document.createElement("p");
paraTitle.textContent = "SCORE TABLE";
score.appendChild(paraTitle);
document.body.appendChild(score);
            //user's selection
let paraUserSelection = document.createElement("p");
score.appendChild(paraUserSelection);
            //computer's selection
let paraComputerSelection = document.createElement("p");
score.appendChild(paraComputerSelection);
            //score's display
let scoreOfRound = document.createElement("p");
score.appendChild(scoreOfRound);
            //game's result
let resultPara = document.createElement("p");
resultPara.classList.add("resultPara");
score.appendChild(resultPara);
            //let begin the score table
display("paper", "paper");
//-----------------------------------------------------------------------------------------------------------
function playRound(e){  //when user has clicked one of the buttons
     if( userScore === 5 || computerScore === 5 )
        reset();   
            //let us determine the userChoice
    let buttonId = e.target.id;
    let userChoice = buttonId;
            //let us learn the computerChoice
    let computerChoice = getComputerChoice();
            //who has won the round?
    let winner = determineRound(userChoice, computerChoice);
            //update the score
    switch(winner){
        case "user":
            userScore++;
            break;
        case "computer":
            computerScore++;
            break;
    }
    if( userScore === 5 || computerScore === 5 )
        celebrate();
    display(userChoice, computerChoice);
}
//-----------------------------------------------------------------------------------------------------------
function getComputerChoice(){
    let computerChoice;
    let is_ok = true;
    let digit;
    while(is_ok){
        let number = Math.random();
        digit = (number * 10);
        digit = Math.floor(digit);
        if( digit !== 0 )
            is_ok = false;
    }
    
    if      ( digit === 1 || digit === 4 || digit === 7 )    //digit: 1-4-7   --> "ROCK"
        computerChoice = "rock";
    else if ( digit === 2 || digit === 5 || digit === 8 )    //digit: 2-5-8   --> "PAPER"
        computerChoice = "paper";
    else                                                     //digit: 3-6-9 --> "SCISSORS"
        computerChoice = "scissors";
    return computerChoice;
}
//-----------------------------------------------------------------------------------------------------------
function determineRound(userChoice, computerChoice){ //result of a single round
                        //determine who wins the round
    switch(userChoice)
        {
        case "rock":    //who has winned the round?
            if(computerChoice === "rock")
                return "none";
            else if (computerChoice === "paper")
                return "computer";
            else if (computerChoice === "scissors")
                return "user";
            break;

        case "paper":   //user has selected "paper"
            if(computerChoice === "rock")
                return "user";
            else if (computerChoice === "paper")
                return "none";
            else if (computerChoice === "scissors")
                return "computer";
            break;

        case "scissors": //user has selected scissors
            if(computerChoice === "rock")
                return "computer";
            else if (computerChoice === "paper")
                return "user";
            else if (computerChoice === "scissors")
                return "none";
            break;
        }   //end switch(userChoice)
} //end determineRound()
//-----------------------------------------------------------------------------------------------------------
function display(user, computer){   //display score
    paraUserSelection.textContent = `User choice: ${user}`;
    paraComputerSelection.textContent = `Computer choice: ${computer}`;
    scoreOfRound.textContent = `Score: ${userScore}-${computerScore}`;
}
//-----------------------------------------------------------------------------------------------------------
function celebrate(){   //celebrate or say sorry according to result
    if(userScore === 5)
        resultPara.textContent = "Cong! You have won!";
    else if(computerScore === 5)
        resultPara.textContent = "You have lost! Try again.";
}
//-----------------------------------------------------------------------------------------------------------
function reset(){
    userScore = 0;
    computerScore = 0;
    resultPara.textContent = "";
}