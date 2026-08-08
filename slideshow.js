// =============================================
// PREMIUM MEMORY SLIDESHOW JAVASCRIPT
// =============================================


// Photos

let photos = [

"image/pic3.jpeg",
"image/pic9.jpeg",
"image/pic1.jpeg",
"image/pic7.jpeg",
"image/pic8.jpeg",
"image/pic11.jpeg",
"image/pic12.jpeg",
"image/pic4.jpeg",
"image/pic10.jpeg"

];



// Love Quotes

let quotes = [

"Every memory with you is my favorite treasure ❤️",

"Distance means so little when someone means so much 💜",

"Your smile is one of my beautiful memories ✨",

"Every picture tells a story of happiness ❤️",

"You are always close to my heart, no matter the distance 🌙",

"Thank you for filling my life with beautiful moments 💕",

"Some memories are priceless, just like you 💎",

"Your happiness will always be my biggest wish 🌹",

"Forever grateful for every moment with you ❤️",

"Happy Birthday Jebin ❤️ You are truly special"

];



let currentIndex = 0;



let image =
document.getElementById("slideImage");


let quote =
document.getElementById("quote");


let current =
document.getElementById("current");


let total =
document.getElementById("total");


let progress =
document.getElementById("progressBar");



total.innerHTML = photos.length;



// Change Slide Function

function showSlide(index){


if(index >= photos.length){

index = 0;

}


if(index < 0){

index = photos.length - 1;

}



currentIndex = index;



// Fade Effect

image.style.opacity = "0";



setTimeout(()=>{


image.src = photos[currentIndex];


quote.innerHTML = quotes[currentIndex];


current.innerHTML = currentIndex + 1;



let percentage =
((currentIndex + 1) / photos.length) * 100;


progress.style.width =
percentage + "%";



image.style.opacity = "1";



},500);



}




// Next Button


function nextSlide(){

showSlide(currentIndex + 1);

}




// Previous Button


function previousSlide(){

showSlide(currentIndex - 1);

}





// Auto Slide


setInterval(()=>{


nextSlide();


},5000);






// ===============================
// Music Control
// ===============================


let music =
document.getElementById("bgMusic");


let musicBtn =
document.getElementById("musicBtn");



let playing=false;



musicBtn.onclick=function(){



if(playing){


music.pause();


musicBtn.innerHTML="🎵";


playing=false;


}

else{


music.play();


musicBtn.innerHTML="⏸️";


musicBtn.classList.add("music-active");


playing=true;


}


};







// ===============================
// Floating Hearts
// ===============================


function createHeart(){


let heart =
document.createElement("div");


heart.className="heart";


heart.innerHTML="❤️";



heart.style.left =
Math.random()*100+"%";



heart.style.animationDuration =
(5+Math.random()*5)+"s";



document
.getElementById("hearts")
.appendChild(heart);



setTimeout(()=>{


heart.remove();


},10000);



}



setInterval(createHeart,500);







// ===============================
// Sparkle Stars
// ===============================


function createStar(){


let star =
document.createElement("div");


star.className="star";



star.style.left =
Math.random()*100+"%";



star.style.top =
Math.random()*100+"%";



document
.getElementById("stars")
.appendChild(star);



setTimeout(()=>{


star.remove();


},3000);



}



setInterval(createStar,300);






// ===============================
// Puzzle Unlock
// ===============================


function checkComplete(){


if(currentIndex === photos.length-1){


document
.querySelector(".unlock-box")
.style.display="block";


}


}




// Puzzle Button


function goPuzzle(){


window.location.href="puzzle.html";


}






// Start First Slide


showSlide(0);
// =============================================
// PART 4 - PREMIUM FINAL EFFECTS
// =============================================


// Last Photo Surprise

let originalShowSlide = showSlide;


showSlide = function(index){


originalShowSlide(index);



setTimeout(()=>{


if(currentIndex === photos.length - 1){


showFinalUnlock();


}


},800);


};





// Final Unlock Animation

function showFinalUnlock(){


let box =
document.querySelector(".unlock-box");



box.style.display="block";



box.innerHTML = `

<h2>
✨ One More Surprise ✨
</h2>

<p>
You completed our beautiful memories ❤️
</p>


<button onclick="goPuzzle()" id="unlockBtn">

🧩 Start Memory Puzzle

</button>

`;



box.style.animation =
"finalShow 2s ease";



createConfetti();


}







// Confetti Effect


function createConfetti(){


for(let i=0;i<80;i++){


let confetti =
document.createElement("div");


confetti.className="confetti";


confetti.innerHTML="✨";



confetti.style.left =
Math.random()*100+"%";



confetti.style.animationDuration =
(2+Math.random()*4)+"s";



document.body.appendChild(confetti);



setTimeout(()=>{


confetti.remove();


},6000);



}


}