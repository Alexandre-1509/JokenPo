const result = document.querySelector('.result')

const humanScore = document.querySelector('#human-score')
const machineScore = document.querySelector('#machine-score')

let humanScoreNumber = 0;
let machineScoreNumber = 0;

const playHuman = (humanChoice) => {
    playTheGame(humanChoice, playMachine())
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors']

    const numeroAleatorio = Math.floor(Math.random() * 3)

    return choices[numeroAleatorio]
}

const playTheGame = (human, machine) => {
    console.log(`Human: ${human} Machine: ${machine}`)

    if(human === machine) {
        result.innerHTML = 'Deu Empate!'
        result.style.color = '#FF4500'
    } else if (human === 'rock' && machine === 'scissors' ||
        human === 'paper' && machine === 'rock' || 
        human === 'scissors' && machine === 'paper'
    ) {
        result.innerHTML = 'Parabéns, você venceu!'
        result.style.color = '#157c15ff'

        humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber
    } else {
        result.innerHTML = 'Você perdeu para a Alexa'
        result.style.color = '#FF0000'

        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
    }


}