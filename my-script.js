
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
} //end getComputerChoice()
//-----------------------------------------------------------------------------------------------------------
function getHumanChoice() { //GETS CHOICE OF USER
    let humanChoice = prompt("Enter your choice: ", "rock-paper-scissors");
    return humanChoice;
} //end getHumanChoice()
//-----------------------------------------------------------------------------------------------------------
function playGame(){    //PLAYS A GAME OF 5 ROUNDS

    let humanScore = 0;
    let computerScore = 0;
    let round = 0;
                        //definition of the function playRound()
    function playRound(){     //PLAYS A SINGLE ROUND
        let humanChoice     = getHumanChoice();
        let computerChoice  = getComputerChoice();
        determineRound(humanChoice, computerChoice);

                            //definition of the function determineRound()
        function determineRound(humanSelection, computerSelection){ //DETERMINES THE RESULT OF A SINGLE ROUND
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
            
            console.log("**********ROUND", round+1, "**********")   //display
            console.log("human:", humanSelection);                  //the
            console.log("computer:", computerSelection);            //score
            console.log("human-computer:", humanScore, "-", computerScore);
            console.log("---------------------------------------");
            round++;   
        } //end determineRound()
    } //end playRound()

            //let's play 5 rounds!
    for(i=0; i<5; i++)
        playRound();
            //let's determine who has won!
    if      (humanScore > computerScore)
        console.log("CONGRATULATIONS! YOU'VE WON!");
    else if (humanScore < computerScore)
        console.log("SORRY! YOU'VE LOST");
    else
        console.log("NO WINNER!")
} //end playGame()
    //let's play the 5 rounds game!
playGame();