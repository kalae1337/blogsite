const typingElement = document.getElementById("typing");

const words = [
    "a picture that you love",
    "a poem that made you feel less alone",
    "an iconic quote"
];

let i = 0;
let j = 0;
let isDeleting = false;

function type() {

    let currentWord = words[i];

    if (isDeleting) {
        j--;
    } else {
        j++;
    }

    typingElement.textContent = currentWord.substring(0, j);

    if (!isDeleting && j === currentWord.length) {
        isDeleting = true;
        setTimeout(type, 1200);
        return;
    }

    if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % words.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}

type();