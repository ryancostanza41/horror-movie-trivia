const optionAVa = document.querySelector(".optionACl");
const optionBVa = document.querySelector(".optionBCl");
const optionCVa = document.querySelector(".optionCCl");
const optionDVa = document.querySelector(".optionDCl");
const showResultVa = document.querySelector(".resultCl");
const questionVa = document.querySelector(".questionCl");                   // connects the variables in javascript to the classes from html

function checkAnswer(answer) {
    if (answer === "rightPa") {
        showResultVa.textContent = "Nice job! You got it right!";
        showResultVa.classList.add("resultRightCl");
        showResultVa.classList.remove("resultWrongCl");
        optionDVa.classList.add("greenBoxCl");
        optionDVa.disabled = true;
        optionAVa.disabled = true;
        optionBVa.disabled = true;
        optionCVa.disabled = true;
        displayNextButtonFu();
    } else if (answer === "wrong1Pa") {
        showResultVa.textContent = "Nope! Try again!";
        showResultVa.classList.add("resultWrongCl");
        showResultVa.classList.remove("resultRightCl");
        optionAVa.classList.add("addXCl");
        optionAVa.disabled = true;
    } else if (answer === "wrong2Pa") {
        showResultVa.textContent = "Wow! You suck!";
        showResultVa.classList.add("resultWrongCl");
        showResultVa.classList.remove("resultRightCl");
        optionBVa.classList.add("addXCl");
        optionBVa.disabled = true;
    } else if (answer === "wrong3Pa") {
        showResultVa.textContent = "Come on, man!";
        showResultVa.classList.add("resultWrongCl");
        showResultVa.classList.remove("resultRightCl");
        optionCVa.classList.add("addXCl");
        optionCVa.disabled = true;
    }
}                                                                           // gives functionality to each individual button

optionAVa.addEventListener("click", () => checkAnswer("wrong1Pa"));
optionBVa.addEventListener("click", () => checkAnswer("wrong2Pa"));
optionCVa.addEventListener("click", () => checkAnswer("wrong3Pa"));
optionDVa.addEventListener("click", () => checkAnswer("rightPa"));          // this is what is connecting the options to the right/wrong answers! I found it all by myself! suck it!

function displayNextButtonFu() {
    const nextButtonVa = document.createElement("button");
    // showResult.appendChild(nextButton);
    nextButtonVa.textContent = "Next →";
    const footerVa = document.querySelector(".footerCl");
    footerVa.classList.add("nextButtonCl");
    footerVa.appendChild(nextButtonVa);                                     // this is what causes the "next" button to appear after clicking the correct answer
}

const questionObj1 = {
    question: `Who was the killer in the original <em>Friday the 13th</em> from 1980?`,
    options: ["<p><strong>A. </strong>Jason Voorhees</p>", "<p><strong>B. </strong>Pamela Voorhees</p>", "<p><strong>C. </strong>Tommy Jarvis</p>", "<p><strong>D. </strong>Crispin Glover</p>"],
    answer: "<p><strong>B. </strong>Pamela Voorhees</p>"
}

function displayQuestionFu(questionPa) {
    questionVa.innerHTML = questionPa.question
    optionAVa.innerHTML = questionPa.options[0]
    optionBVa.innerHTML = questionPa.options[1]
    optionCVa.innerHTML = questionPa.options[2]
    optionDVa.innerHTML = questionPa.options[3]
}

// displayQuestionFu(questionObj1)

// console.log(question1.question)

const questionObj2 = {
    question: `Leatherface from <em>The Texas Chainsaw Massacre</em> was inspired by which real life serial killer?`,
    options: ["<p><strong>A. </strong>Ed Gein</p>", "<p><strong>B. </strong>Ted Bundy</p>", "<p><strong>C. </strong>Jeffrey Dahmer</p>", "<p><strong>D. </strong>John Wayne Gacy</p>"],
    answer: "<p><strong>A. </strong>Ed Gein</p>"
}

displayQuestionFu(questionObj2)


// I don't remember anything we were doing lol. 
// I was messing around with the function displayQuestionFu(questionPa) and I replaced options[0] with answer but nothing changed. 
// wtf!

// wtf is connecting the right/wrong answers with the different options?

// why does function displayQuestionFu have a parameter of (questionPa)? should it be (questionObj1)?