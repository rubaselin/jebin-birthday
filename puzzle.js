let board =
document.getElementById("puzzleBoard");


let moves=0;

let selected=null;


let timer=0;

let timeStart;



let pieces=[];



function createPuzzle(){


board.innerHTML="";


pieces=[];


for(let i=0;i<9;i++){


pieces.push(i);


}


pieces.sort(()=>Math.random()-0.5);



pieces.forEach((piece)=>{


let tile=document.createElement("div");


tile.className="tile";


let x =
(piece%3)*-120;


let y =
Math.floor(piece/3)*-120;



tile.style.backgroundPosition =
`${x}px ${y}px`;



tile.dataset.value=piece;



tile.onclick=()=>selectTile(tile);



board.appendChild(tile);


});



}



function selectTile(tile){


if(!selected){


selected=tile;


tile.classList.add("selected");


}

else{


swapTiles(selected,tile);


selected.classList.remove("selected");


selected=null;


moves++;


document.getElementById("moves")
.innerHTML=moves;



checkWin();


}



}





function swapTiles(a,b){


let temp=a.style.backgroundPosition;


a.style.backgroundPosition=
b.style.backgroundPosition;


b.style.backgroundPosition=temp;


let t=a.dataset.value;


a.dataset.value=b.dataset.value;


b.dataset.value=t;


}






function shufflePuzzle(){


moves=0;


document.getElementById("moves")
.innerHTML=0;


createPuzzle();


if(!timeStart){


startTimer();


}


}




function startTimer(){


timeStart=setInterval(()=>{


timer++;


document.getElementById("timer")
.innerHTML=timer;


},1000);


}






function checkWin(){

let tiles =
document.querySelectorAll(".tile");

let correct=true;


tiles.forEach((tile,index)=>{

    if(tile.dataset.value != index){

        correct=false;

    }

});


if(correct){

    clearInterval(timeStart);


    document.getElementById("winBox")
    .style.display="block";


}

}




function goQuiz(){


window.location.href="quiz.html";


}





createPuzzle();

startTimer();