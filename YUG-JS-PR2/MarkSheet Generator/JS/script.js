const MyMarksheet = document.getElementById('MyMarksheet');
const roll = document.getElementById('roll');
const name = document.getElementById('name');
const htmlMarks = document.getElementById('html');
const javaMarks = document.getElementById('java');
const cssMarks = document.getElementById('css');


const nameDisplay = document.getElementById('name-display');
const rollDisplay = document.getElementById('roll-display');
const htmlDisplay = document.getElementById('html-display');
const javaDisplay = document.getElementById('java-display');
const cssDisplay = document.getElementById('css-display');

let isDisplay = false;
function handleMyMarkSheet() {
    if (isDisplay) {
        MyMarksheet.classList.add('d-none');
        isDisplay = false;
    } else {
        MyMarksheet.classList.remove('d-none');
        isDisplay = true;
    }
}

const totalDisplay = document.getElementById('total-display');
const percentDisplay = document.getElementById('percent-display');
const resultDisplay = document.getElementById('result-display');
const gradeDisplay = document.getElementById('grade-display');

function handleSubmit() {
    nameDisplay.innerText = name.value;
    rollDisplay.innerText = roll.value;
    htmlDisplay.innerText = htmlMarks.value;
    cssDisplay.innerText = cssMarks.value;
    javaDisplay.innerText = javaMarks.value;
    totalDisplay.innerText = Number(htmlDisplay.innerText) +
     Number(cssDisplay.innerText) +
     Number(javaDisplay.innerText);
    percentDisplay.innerText = totalDisplay.innerText / 3;

    if (percentDisplay.innerText >= 90) {
        gradeDisplay.innerText = "A";
    } else if (percentDisplay.innerText >= 80) {
        gradeDisplay.innerText = "B";
    } else if (percentDisplay.innerText >= 70) {
        gradeDisplay.innerText = "C";
    } else {
        gradeDisplay.innerText = "D";
    }
}