let humanScore = 0;
let computerScore = 0;
const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const score = document.getElementById("score");
const result = document.createElement("div");
rock.addEventListener("click", () => {playRound("rock",getComputerChoice()) } );
paper.addEventListener("click", () =>  {playRound("paper",getComputerChoice()) });
scissors.addEventListener("click",() =>  {playRound("scissors",getComputerChoice())} );

function getComputerChoice() {
    let choiceCPU = Math.floor(Math.random() * 3);
    if (choiceCPU === 0) return "Rock";
    if (choiceCPU === 1) return "Paper";
    if (choiceCPU === 2) return "Scissors";

}

function getHumanChoice() {
    return prompt("Rock, Scissors or Paper?");

}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
    if (humanChoice === computerChoice)
        console.log("Draw!!!");
    else if (humanChoice === "Paper" && computerChoice === "Rock") {

        humanScore += 1;
        console.log(`You Win! Paper beats Rock`);
    }
    else if (humanChoice === "Rock" && computerChoice === "Scissors") {

        humanScore += 1;
        console.log(`You Win! Rock beats Scissors`);
    }
    else {
        computerScore += 1;
        console.log(`You Lose! ${computerChoice} beats ${humanChoice}`)
    }
    score.textContent = `Score: \nYou: ${humanScore} CPU: ${computerScore}`;
    if(Number(humanScore) === 5) {
    alert("You WIN!!!");
    location.reload();
}
 if (Number(computerScore) === 5) {
    alert("You Lose!!!");
    location.reload();

}
    
}
/*function playGame(){
for (let i = 0; i < 5; i++) { playRound(getHumanChoice(), getComputerChoice()); };

}
playGame();*/

//(humanScore > computerScore)? console.log("You WIN!!!") : (humanScore < computerScore)? console.log("You Lose!!!") : console.log("Draw!!!");

