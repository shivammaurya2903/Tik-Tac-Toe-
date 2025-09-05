let boxes = document.querySelectorAll(".box") ;
let resetbtn = document.querySelector("#reset-btn") ;
let newgamebtn = document.querySelector("#new-game-btn");
let msgcontainer = document.querySelector("#msg") ;

let turn0 = true ;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
] ;

const resetgame = () => {
    turn0 = true ;
    enableboxes() ;
    msgcontainer.classList.add("hide") ;
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
      console.log("box is clicked");  
      if(turn0){
        box.innerText = "0" ;
        turn0 = false ;
      }else {
        box.innerText = "X" ;
        turn0 = true ;
      }
      box.disabled = true ;

      checkWinner() ;
    })
}) ;

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true ;
    }
} ;

const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false ;
        box.innerText = "" ;
    }
} ;

const showWinner = (Winner) => {
    msgcontainer.innerText = `CONGRATULATIONS! ${Winner} wins!`;
    msgcontainer.classList.remove("hide") ;
    disableboxes() ;
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let position1 = boxes[pattern[0]].innerText;
    let position2 = boxes[pattern[1]].innerText;
    let position3 = boxes[pattern[2]].innerText;

    if (position1 !== "" && position1 === position2 && position2 === position3) {
      console.log("Winner", position1);
      showWinner(position1);
      break;
    }
  }
};
 

newgamebtn.addEventListener("click",resetgame) ;
resetbtn.addEventListener("click" ,resetgame ) ;