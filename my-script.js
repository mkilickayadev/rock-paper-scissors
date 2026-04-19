//create buttons
let buttonsDiv = document.createElement("div");
let buttonId = ["rock", "paper", "scissors"];
let buttonsArr = [];

function callback(item){
    let btn = document.createElement("button");
    btn.textContent = item;
    btn.id = item;
    buttonsArr.push(btn);
    buttonsDiv.appendChild(btn);
    //return btn;
}
buttonId.map(callback);
document.body.appendChild(buttonsDiv);
buttonsDiv.addEventListener("click", playRound);
/////////////////////////////////////////////////////////////////////////////////////////////////////////////
//define global variables
let userScore = 0;
let computerScore = 0;
            //Let create Score Table
let scoreTable = document.createElement("div");
let paraArr = [];
            //title of scoreTable table
let paraTitle = document.createElement("p");
paraTitle.textContent = "SCORE TABLE";
paraArr.push(paraTitle);            
            //user's selection
let paraUserSelection = document.createElement("p");
paraArr.push(paraUserSelection);
            //computer's selection
let paraComputerSelection = document.createElement("p");
paraArr.push(paraComputerSelection);
            //scoreTable's display
let paraRoundScore = document.createElement("p");
paraArr.push(paraRoundScore);
            //game's result
let resultPara = document.createElement("p");
resultPara.classList.add("resultPara");
paraArr.push(resultPara);

paraArr.forEach(item=>{
    scoreTable.appendChild(item);
});
document.body.appendChild(scoreTable);
            //let begin the score table
display("paper", "paper");
//-----------------------------------------------------------------------------------------------------------
function playRound(e){  //when user has clicked one of the buttonsArr
    if(e.target.tagName !== "BUTTON")
        return;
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
    const choices = ["rock", "paper", "scissors"];
    let randomDigit = Math.floor((Math.random() * 3));
    return choices[randomDigit];
}
//-----------------------------------------------------------------------------------------------------------
function determineRound(userChoice, computerChoice){ //result of a single round
                        //determine who wins the round
    if(userChoice === computerChoice)
        return;
            //win conditions for user
    const winConditions = {
        rock:       "scissors",
        paper:      "rock",
        scissors:   "paper"
    };
    return winConditions[userChoice] === computerChoice ? "user" : "computer";
} //end determineRound()
//-----------------------------------------------------------------------------------------------------------
function display(user, computer){   //display score
    paraUserSelection.textContent = `User choice: ${user}`;
    paraComputerSelection.textContent = `Computer choice: ${computer}`;
    paraRoundScore.textContent = `Score: ${userScore}-${computerScore}`;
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