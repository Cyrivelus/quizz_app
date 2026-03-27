const quizData = [
{
    question: "Quelle est la capitale de la France",
    options: ["Paris", "Lyon", "Marseille", "Bordeaux"],
    answer: "Paris"
},
{
    question: "Quel est le plus grand pays du monde",
    options: ["Russie", "Canada", "Chine", "Etats-Unis"],
    answer: "Russie"
},
{
    question: "Quel est le plus grand océan du monde",
    options: ["Pacifique", "Atlantique", "Indien", "Arctique"],
    answer: "Pacifique"
}
];
let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const submitButton = document.getElementById('submit');
const resultatElement = document.getElementById('resultat');

function afficherQuestion() {
    const question = quizData[currentQuestion];
    questionElement.textContent = question.question;
    optionsElement.innerHTML = '';
    question.options.forEach(option => {
        const li = document.createElement('li');
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'option';
        input.value = option;
        li.appendChild(input);
        li.appendChild(document.createTextNode(option));
        optionsElement.appendChild(li);
    });
}

afficherQuestion();

submitButton.addEventListener('click', () => {
    const selectedOption = document.querySelector('input[name="option"]:checked');
    if (selectedOption) {
        const answer = selectedOption.value;
        if (answer === quizData[currentQuestion].answer) {
            score++;
            resultatElement.textContent = `Bonne réponse ! Votre score est de ${score}/${currentQuestion + 1}`;

        }
        currentQuestion++;
        if (currentQuestion < quizData.length){
            afficherQuestion();
        }else{
            resultatElement.textContent = `Quiz terminé ! Votre score final est de ${score}/${quizData.length}`;
            submitButton.disabled = true;

        }
        }else{
            resultatElement.textContent = 'Veuillez sélectionner une option';
        }
    });
