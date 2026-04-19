# UNDERSTAND THE PROBLEM
    A game, Rock-Paper-Scissors, will be created which is played on the UI. The initial version was console-based.
    Wikipedia defines the game as below:
        "an intransitive hand game, usually played between two people, in which each player simultaneously forms one of three 
        shapes with an outstretched hand. These shapes are "rock" (a closed fist), "paper" (a flat hand), and "scissors" 
        (a fist with the index finger and middle finger extended, forming a V)."
    The game's rules dictate that:
        - Rock beats scissors
        - Paper beats rock
        - Scissors beats paper
# PLAN
## What kind of user interface (UI) does the program have?
The user interface (UI) consists of three buttons: Rock, Paper and Scissors. Also, there exists also a score table that shows the current choices of the user and computer. And, as the user (us) plays rounds by clicking the buttons it updates the score.
## Who are the players of the game?
User (us) plays against the computer.
## What kind of input transition does the program have?
When the user has clicked a button for playing a single round, the program identifies whether it is rock or paper or scissors, which is the input.
## How long does the game last?
The one having achieved 5 points is the winner and the game is over.
## How is the game played?
The only thing to do for playing the game is clicking the buttons.

# PSEUDOCODE
1. Create buttons
2. Create global variables for scores of user and computer
3. Create a score table
4. When user clicks one of the buttons, the function playRound() is called
5. The function playRound() resets the game if user or computer has achieved 5 points before it is called
6. The function playRound() first determines the user's choice from event's identifies
7. The function playRound() then gets the computer's choice by calling the function getComputerChoice()
8. The function playRound() determines the winner by calling the function determineRound()
9. The function playRound() calls the function celebrate() if user or computer acihieves 5 points after it has been called
10. The function playRound() displays the score by calling the function display()