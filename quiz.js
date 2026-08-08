const questions = [

    {
        question: "1. Namma first time pesina feeling epdi irundhuchu?",
        options: [
            "A) Normal 😌",
            "B) Konjam special ✨",
            "C) Romba special ❤️",
            "D) Immediately unforgettable 🥹"
        ],
        answer: 3
    },

    {
        question: "2. Naan unakku enna?",
        options: [
            "A) Friend 😊",
            "B) Best person 💕",
            "C) Special someone ❤️",
            "D) Ellame 🫶"
        ],
        answer: 3
    },

    {
        question: "3. Namma relationship-la enakku most favourite thing enna?",
        options: [
            "A) Namma conversations 💬",
            "B) Namma memories 📸",
            "C) Namma understanding 🫂",
            "D) Above all ❤️"
        ],
        answer: 3
    },

    {
        question: "4. Distance irundhalum namma love-ku enna aagum?",
        options: [
            "A) Konjam change aagum",
            "B) Strong aagum 💪",
            "C) Nothing can change it ❤️",
            "D) Always stronger ♾️"
        ],
        answer: 3
    }

];


let currentQuestion = 0;
let score = 0;
let answered = false;


const questionBox = document.getElementById("question");
const optionsBox = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");


function loadQuestion() {

    answered = false;

    nextBtn.disabled = true;

    let q = questions[currentQuestion];

    questionBox.innerHTML = q.question;

    optionsBox.innerHTML = "";


    q.options.forEach((option, index) => {

        let button = document.createElement("button");

        button.className = "option";

        button.innerHTML = option;


        button.onclick = function () {

            if (answered) {
                return;
            }

            answered = true;


            let allOptions =
                document.querySelectorAll(".option");


            allOptions.forEach(btn => {
                btn.disabled = true;
            });


            if (index === q.answer) {

                score++;

                button.innerHTML =
                    "✅ " + option;

            }

            else {

                button.innerHTML =
                    "❌ " + option;

                allOptions[q.answer].innerHTML =
                    "✅ " + q.options[q.answer];

            }


            nextBtn.disabled = false;

        };


        optionsBox.appendChild(button);

    });

}


function nextQuestion() {

    if (!answered) {
        return;
    }


    currentQuestion++;


    if (currentQuestion < questions.length) {

        loadQuestion();

    }

    else {

        showResult();

    }

}


function showResult() {

    document.querySelector(".quiz-card").style.display = "none";

    document.getElementById("result").style.display = "block";


    document.getElementById("scoreText").innerHTML =

        `
        Your Score: ${score}/${questions.length}

        <br><br>

        ❤️ You completed my Love Quiz ❤️

        <br><br>

        Thank you for knowing my heart 💜
        `;

}


function finalPage() {

    window.location.href = "final.html";

}


// Start Quiz
loadQuestion();