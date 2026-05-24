const randomBtn = document.querySelector('.randomBtn');
const coins = document.querySelector('#coins');
const object = document.querySelector('.object');

randomBtn.addEventListener('click', () => {
    let randomNumber = Math.floor(Math.random() * 100);
    if (randomNumber % 2 == 0) {
        coins.src = "./resources/heads.svg";
        object.textContent = 'Heads';
    } else {
        coins.src = "./resources/tails.svg";
        object.textContent = 'Tails';
    }
})