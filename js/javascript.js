let userscore=0;
let compscore=0;
let rounds=0;
const maxRounds=5;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector('#msg');
const userscorepara=document.querySelector("#user-score");
const compscorepara=document.querySelector("#comp-score");

const gencompchoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
};

const drawgame=()=>{
    msg.innerText="Game Was Draw. Play Again";
    msg.style.backgroundColor="#081b31";
};

const showwinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=userscore;
        msg.innerText=`You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        compscore++;
        compscorepara.innerText=compscore;
        msg.innerText=`You Lost! ${compchoice} beats Your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
};

const playGame=userchoice=>{
    if(rounds>=maxRounds)return;
    const compchoice=gencompchoice();
    if(userchoice===compchoice){
        drawgame();
    }else{
        let userwin=true;
        if(userchoice==="rock"){
            userwin=compchoice==="paper"?false:true;
        }else if(userchoice==="paper"){
            userwin=compchoice==="scissors"?false:true;
        }else{
            userwin=compchoice==="rock"?false:true;
        }
        showwinner(userwin,userchoice,compchoice);
    }
    rounds++;
    if(rounds===maxRounds){
        msg.innerText=`Game Over! Final Score - You: ${userscore}, Comp: ${compscore}`;
        msg.style.backgroundColor="#444";
        choices.forEach(c=>c.removeEventListener("click",clickHandler));
    }
};

const clickHandler=e=>{
    const userchoice=e.currentTarget.getAttribute("id");
    playGame(userchoice);
};

choices.forEach(choice=>{
    choice.addEventListener("click",clickHandler);
});
