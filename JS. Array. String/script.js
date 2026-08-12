// Завдання номер 1
let totalScore = 0;

let Questions = [
    {
        Question: "Чи правда, що каченя вважає мамою того, кого побачило першим після народження?",
        CorrectAnswer: true,
        Scorre: 10
    },
    {
        Question: "Чи правда, що у восьминогів два серця?",
        CorrectAnswer: false,
        Scorre: 5
    },
    {
        Question: "Чи правда, що черепахи плачуть?",
        CorrectAnswer: true,
        Scorre: 10
    },
    {
        Question: "Чи правда, що найперші машини були двоколісними?",
        CorrectAnswer: false,
        Scorre: 5
    },
    {
        Question: "Чи правда, що, якщо тигра поголити, він все одно залишиться смугастим?",
        CorrectAnswer: true,
        Scorre: 10
    },
    {
        Question: "Чи правда, що зебри бігають зигзагами?",
        CorrectAnswer: true,
        Scorre: 10
    },
]

for (let i = 0; i < Questions.length; i++) {
    let answer = confirm(Questions[i].Question)

    if(Questions[i].CorrectAnswer == answer)
    {
        totalScore += Questions[i].Scorre
    }
}

alert("Твої балли: " + totalScore)
// Завдання номер 2

const CORRECTWORDS = "абвгґдеєжзиіїйклмнопрстуфхцчшщьюяАБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯabcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ. ";

let world = prompt("Введіть ПІБ без символів")

let print = true;

for (let i = 0; i < world.length; i++) {
    let char = world[i]

    if (!CORRECTWORDS.includes(char)) {
        alert("Ви ввели не коректо імя")
        print = false
        break;
    }
}

if (print) {
    alert("Ви вели все вірно вітаю")
}
//Завдання номер 3
let siute = prompt("Введіть http-адресу")

let url = new URL(siute)

alert(
    'Протокол: ' + url.protocol
    + "\nХост: " + url.host
    + '\nШлях: ' + url.pathname
    + '\nРядок запиту: ' + url.search
)
//Завдання номер 4
const BOARD = document.getElementById('chessboard')

for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) 
    {
        const cell = document.createElement('div')

        if ((col + row) % 2 === 0 ) {
            cell.style.backgroundColor = 'brown'
        }else{cell.style.backgroundColor = 'yellow'}

        BOARD.appendChild(cell)
    }   
    
}   