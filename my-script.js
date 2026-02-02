let humanScore = 0;
let computerScore = 0;
let round = 0;

function getComputerChoice() {  //GETS CHOICE OF COMPUTER
    let randomNumber;               //first get a
    randomNumber = Math.random();   //random random number,
    let number = randomNumber;      //assign it for processing

    firstDigit = 0;             //let's
    while(number >= 0.1){       //get the
        number = number - 0.1;  //first digit of
        firstDigit++;           //random number
    }
                                //return computerChoice
    if      ( firstDigit === 1 || firstDigit === 4 || firstDigit === 7 )    //firstDigit: 1-4-7   --> "ROCK"
        computerChoice = "rock";
    else if ( firstDigit === 2 || firstDigit === 5 || firstDigit === 8 )    //firstDigit: 2-5-8   --> "PAPER"
        computerChoice = "paper";
    else                                                                    //firstDigit: 0-3-6-9 --> "SCISSORS"
        computerChoice = "scissors";
    return computerChoice;
}

function getHumanChoice() { //GETS CHOICE OF USER
    let humanChoice = prompt("Enter your choice: ", "rock-paper-scissors");
    return humanChoice;
}
//---------------------------------------------------------------------------------------------------------------
function determineRound(humanSelection, computerSelection){
                    //make humanSelection case-insensitive
    humanSelection = humanSelection.toLowerCase();
                        //determine who wins the round
    switch(humanSelection)
        {
        case "rock":    //user has selected "rock"
        if(computerSelection === "rock")
            { alert("Same choice!"); }
        else if (computerSelection === "paper")
            { alert("You lose! Paper beats rock!"); computerScore++; }
        else if (computerSelection === "scissors")
            { alert("You win! Rock beats scissors!"); humanScore++; }
        break;

        case "paper":   //user has selected "paper"
        if(computerSelection === "rock")
            { alert("You win! Paper beats rock!"); humanScore++; }
        else if (computerSelection === "paper")
            { alert("Same choice!"); }
        else if (computerSelection === "scissors")
            { alert("You lose! scissors beats paper!"); computerScore++; }
        break;

        case "scissors": //user has selected scissors
        if(computerSelection === "rock")
            { alert("You lose! Rock beats scissors!"); computerScore++; }
        else if (computerSelection === "paper")
            { alert("You win! Scissors beats paper!"); humanScore++; }
        else if (computerSelection === "scissors")
            { alert("Same choice!");  }
        break;
        }   //end switch(humanSelection)
    
    console.log("**********ROUND", round+1, "**********")
    console.log("human:", humanSelection);
    console.log("computer:", computerSelection);
    console.log("human-computer:", humanScore, "-", computerScore);
    console.log("---------------------------------------");
    round++;   
    }   //end determineRound()
//---------------------------------------------------------------------------------------------------------------
function playRound(){     //let's play a single round
    let humanChoice     = getHumanChoice();
    let computerChoice  = getComputerChoice();
    determineRound(humanChoice, computerChoice);
}
//---------------------------------------------------------------------------------------------------------------
function playGame(){    //game is of 5 rounds
    for(i=0; i<5; i++)
        playRound();
    if      (humanScore > computerScore)
        console.log("CONGRATULATIONS! YOU'VE WON!");
    else if (humanScore < computerScore)
        console.log("SORRY! YOU'VE LOST");
    else
        console.log("NO WINNER!")
}
playGame();