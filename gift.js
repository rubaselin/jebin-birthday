function openGift(){


let gift=document.getElementById("gift");


gift.classList.add("open");



setTimeout(function(){


document.getElementById("photoFrame")
.style.display="block";



document.getElementById("message")
.innerHTML=

`
❤️ My Special Person ❤️

<br><br>

Every memory with you is precious.

<br><br>

Distance doesn't matter,
because you are always in my heart.

<br><br>

Happy Birthday Jebin 💜

`;



document.getElementById("openBtn")
.style.display="none";



},1500);



}
function openSlideshow(){

    window.location.href="slideshow.html";

}