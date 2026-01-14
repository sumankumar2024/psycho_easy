let userscore2 = 0;
let compscore2 = 0;

const userscore = document.querySelector("#userscore");
const compscore = document.querySelector("#compscore");
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const gencomch = () => {
    const options = ["rock", "paper", "scissors"];
    const ret = Math.floor(Math.random() * 3);
    return options[ret];
};

const drawgame = () => {
    msg.innerHTML = "Game was drawn. Play again";
};

const showwinner = (userwin, userchoice, compchoice) => {
    if (userwin) {
        userscore2++;
        userscore.innerHTML = userscore2;
        msg.innerText = `You win! ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compscore2++;
        compscore.innerHTML = compscore2;
        msg.innerText = `You lost. ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    const compChoice = gencomch();

    if (userChoice === compChoice) {
        drawgame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showwinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
