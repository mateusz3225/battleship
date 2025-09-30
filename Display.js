const StartGameButton = document.querySelector('.ConfirmPlayerNames');
const InputPlayerScreen = document.querySelector('#InputPlayerScreen');
const GridPlayer1 = document.querySelector('#gridPlayer1');
const GridPlayer2 = document.querySelector('#gridPlayer2');
const ShowTurn = document.querySelector('#ShowTurn');
const ArrayInputY = document.querySelectorAll('.ShipInputY');
const ArrayInputX = document.querySelectorAll('.ShipInputX');
let player1,player2;
let ArrayOfCellsP1 = [];
let ArrayOfCellsP2 = [];
StartGameButton.addEventListener('click', () =>
{
    player1 = new Players(document.querySelector('.NameOf1st').value,true);
    player2 = new Players('computer',false);
  
    InputPlayerScreen.classList.add('hide');
        for(i=0;i<100;i++){
        let Div = document.createElement('div');
        Div.classList.add('cellP1');
        GridPlayer1.appendChild(Div);
            ArrayOfCellsP1.push(Div);
        };

        for(i=0;i<100;i++){
        let Div = document.createElement('div');
        Div.classList.add('cellP2');
        GridPlayer2.appendChild(Div);
         ArrayOfCellsP2.push(Div);
        };
        player1.Gameboard.populate(Number(ArrayInputY[0].value),Number(ArrayInputX[0].value),3,ArrayOfCellsP1);
        player1.Gameboard.populate(Number(ArrayInputY[1].value),Number(ArrayInputX[1].value),2,ArrayOfCellsP1);
        player1.Gameboard.populate(Number(ArrayInputY[2].value),Number(ArrayInputX[2].value),4,ArrayOfCellsP1);
        player2.Gameboard.populate(Math.floor(Math.random()*9),Math.floor((Math.random()*9)),3,ArrayOfCellsP2);
        player2.Gameboard.populate(Math.floor((Math.random()*9)),Math.floor((Math.random()*9)),2,ArrayOfCellsP2);
        player2.Gameboard.populate(Math.floor((Math.random()*9)),Math.floor((Math.random()*9)),4,ArrayOfCellsP2);
}) 
document.addEventListener('click', (e) => {
  // if (e.target.matches('.cellP1') && player2.AllowedToStrike === true) {
  //   const found = ArrayOfCellsP1.indexOf(ArrayOfCellsP1.find((element)=> element === e.target));
  //   let y = found.toString().charAt(0);
  //   if(found<10) {y=0};
  //   let x = found%10;
  //   let result = player1.Gameboard.recieveAttack(y,x);
  //   player1.Gameboard.resultInterpretation(result,found,ArrayOfCellsP1,y,x,InputPlayerScreen);
  //   player2.AllowedToStrike = false;
  //   player1.AllowedToStrike = true;
  //   ShowTurn.innerHTML = `Turn: ${player1.name}`;
  //   e.target.classList.remove('cellP1');
  //   e.target.classList.add('nonavailable');
  // }
  if (e.target.matches('.cellP2') && player1.AllowedToStrike === true) {
     const found = ArrayOfCellsP2.indexOf(ArrayOfCellsP2.find((element)=> element === e.target));
    let y = found.toString().charAt(0);
    if(found<10) {y=0};
    let x = found%10;
    let result = player2.Gameboard.recieveAttack(y,x);   
    if (result === 'the winner is ...') {alert(`the winner is ${player1.name}`)};
    player2.Gameboard.resultInterpretation(result,found,ArrayOfCellsP2,y,x);
    player1.AllowedToStrike=false;
    player2.AllowedToStrike=true;
    ShowTurn.innerHTML = `Turn: ${player2.name}`;
        e.target.classList.remove('cellP2');
     e.target.classList.add('nonavailable');
     player2.StartComputerTurn();
  }



});