# Rock Paper Scissors Game (Revisited)
**🔗 [Live Preview](https://mkilickayadev.github.io/rock-paper-scissors/)**
    This project is a modern, UI-based implementation of the classic Rock Paper Scissors game, developed as part of The Odin Project curriculum. While the initial iteration was console-based, this version focuses on dynamic DOM management, event delegation, and clean code principles.

        "An intransitive hand game, usually played between two people, in which each player simultaneously forms one of three shapes with an outstretched hand." 
                                                                            — Wikipedia

## Key Features
    Interactive UI: Users interact with the game via dynamic "Rock", "Paper", and "Scissors" buttons.

    Live Scoreboard: Real-time tracking of user choices, computer choices, and the current match score.

    Winning Logic: The first player (user or computer) to reach 5 points wins the game.

    Seamless Reset: Automated game state reset, allowing for immediate replay without the need for page reloads.

## Technical Implementation
Event Delegation & Performance
    To optimize memory usage and performance, Event Delegation was utilized. Instead of attaching individual event listeners to each button, a single listener was declared on the parent container. This leverages event bubbling to handle interactions efficiently.

### Object Mapping Logic
    To reduce cyclomatic complexity and avoid "if-else" cascades, the winner determination logic was refactored using Object Mapping. By utilizing an object-based win-condition map, the code became more declarative, readable, and maintainable.

### Dynamic UI Generation
    The entire UI is generated dynamically using JavaScript DOM methods. Adhering to the DRY (Don't Repeat Yourself) principle, the project utilizes arrays and iterator methods (.forEach() and .map()) to automate element creation, minimizing code redundancy.

### Git Workflow
    The project serves as a practical application of Git Branching. Developing features on separate branches before merging into the main line helped solidify a professional version control workflow.

## How to Run
**🔗 [Live Preview](https://mkilickayadev.github.io/rock-paper-scissors/)**
1. Clone this repository to your local machine.

2. Open the index.html file in any modern web browser.

## Lessons Learned
    Modular Design: Gained experience in separating game logic (Pure Functions) from UI components (Side Effects) to avoid tightly coupled code.

    DOM Mastery: Deepened understanding of DOM manipulation and event propagation (bubbling/capturing) in a production-like setting.

    Clean Code: Applied professional standards for variable naming and functional independence, guided by an iterative review process.

    Git Version Control: Experienced the practical application of branching in a real-world coding project.