let namebox = document.getElementById("playerbox");
let name1 = localStorage.getItem("naam");

let showName = () => {
    namebox.textContent = "Player: " + name1;
}
showName();

let index= 0;
let score = 0;
let a1=[];

let loadQuestion = async() => 
    {
        a1 = await fetch("./quiz.json");
        a1 = await a1.json();
        showQuestion();
    }
let questionBox = document.getElementById("question");
let optoinBox = document.getElementById("options");
let nextbtn = document.getElementById("next-btn");
let current;
let showQuestion = () => 
{
    current = a1[index];
    questionBox.textContent = current.question;
    current.options.forEach(
        (str,i) =>
             {
                let b1 = document.createElement("button");
                b1.textContent = str;
                b1.classList.add("option-btn");
                b1.addEventListener("click",
                    () => 
                    {
                        checkAnswer(i);
                    }
                );
                optoinBox.appendChild(b1);
            }
    );
}
let nextQuestion = () =>
{
    index++;
    optoinBox.innerHTML = "";
    if(index>=a1.length)
    {
        questionBox.textContent = "Quiz Completed";
        nextbtn.style.display = "none";
        return;
    }
    showQuestion();
}
let ScoreTag = document.getElementById("score");
let checkAnswer = (click_index) =>
{
    let right_index = current.correct;
    if(click_index === right_index)
    {
        score++;
        ScoreTag.textContent = "Score: " + score;
    }
    
}
   

loadQuestion();

