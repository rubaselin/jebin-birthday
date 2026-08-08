function openLetter() {

    document.getElementById("envelope").style.display = "none";

    document.getElementById("letter").style.display = "block";

    typing();

}



let text = `

Happy Birthday Jebipaaaa ❤️

You are my special person.



No matter how many miles separate us, my love always finds its way to you. 🌙❤️
You are more than someone I love; you are someone I never want to lose.🫶


If my heart could speak, it would say your name every time. 💜
I may not be beside you today, but a piece of my heart is always with you. 🥹❤️


You are my favorite thought, my sweetest memory, and my most special person. 💖 ❤️

`;

let i = 0;

function typing() {

    let box = document.getElementById("message");

    box.innerHTML = "";

    i = 0;

    let timer = setInterval(function () {

        box.innerHTML += text.charAt(i);

        i++;

        if (i >= text.length) {

            clearInterval(timer);

            // Show Next Button
            document.getElementById("nextBtn").style.display = "block";

        }

    }, 50);

}