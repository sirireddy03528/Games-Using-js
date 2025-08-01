let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newgamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=true;

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8]
];

const resetgame=()=>{
    turnO=true;
    enabledboxes();
    msgcontainer.classList.add("hide");
};

const disabledboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enabledboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
});

const showwinner=(winner)=>{
    msg.innerText=`Congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disabledboxes();
};

const checkwinner=()=>{
    let isWinner=false;
    for(let pattern of winPatterns){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val!==""&&pos2val!==""&&pos3val!==""){
            if(pos1val===pos2val&&pos2val===pos3val){
                isWinner=true;
                showwinner(pos1val);
                return;
            }
        }
    }
    let isTie=true;
    boxes.forEach((box)=>{
        if(box.innerText===""){
            isTie=false;
        }
    });
    if(!isWinner&&isTie){
        msg.innerText="It's a Tie!";
        msgcontainer.classList.remove("hide");
        disabledboxes();
    }
};

newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
