let userScore = 0;
let computerScore = 0;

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