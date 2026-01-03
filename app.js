// tic-tac-toe game logic
let boxes = document.querySelectorAll(".box");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");
let newGameBtn = document.querySelector(".new-btn");
let resetBtn = document.querySelector(".reset-btn");

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

let turnO =true; //playerX,player0


const disableBoxes = () =>{
    for(box of boxes){
        box.disabled = true;
    }
}

//show winner - who is winner(player0,playerX)
const showWin = (winner) => { 
    msg.innerText =`Congratulations, winner is ${winner}`;
    msgContainer.classList.remove('hide');
    disableBoxes();
}

//Check Winner player0,playerX
const checkWin = () => {
    for (let pattern of winPatterns) {

        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (
            pos1val !== "" &&
            pos1val === pos2val &&
            pos2val === pos3val
        ) {
            showWin(pos1val);
            return true;
        }
    }
    return false;
};

const checkDraw = () => {
    let isDraw = true;

    boxes.forEach((box) => {
    if (box.innerText === "") {
        isDraw = false;
    }
    });

    if (isDraw) {
    msg.innerText = "Match Draw";
    msgContainer.classList.remove("hide");
    }
};

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            box.classList.add("o");
            turnO=false;
        }
        else{
            box.innerText="X";
            box.classList.add("x");
            turnO=true;
        }
        box.disabled=true;
        let isWinner = checkWin();
        if (!isWinner) {
        checkDraw();}
    })
});

const resetGame = () =>{
    turnO = true;
    enableBoxes();
    msgContainer.classList.add('hide');
}

const  enableBoxes = () =>{
    for(box of boxes){
        box.disabled = false;
        box.classList.remove("x", "o");
        box.innerText = "";
        msg.innerText="";
    }
}
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);