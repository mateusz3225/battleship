class Ship {
    constructor(length,NumberofTakenHits,isSunkBool) {
        this.length=length;
        this.NumberofTakenHits = NumberofTakenHits;
        this.isSunkBool = isSunkBool;
    }
    hit() {
        this.NumberofTakenHits +=1;
        this.isSunk();
    }
    isSunk() {
        if (this.NumberofTakenHits>= this.length) {
            this.isSunkBool = true;
        }
    }
}
class Gameboard {
    constructor() {
        this.grid = Array.from({ length: 10 }, () => Array(10).fill(null));
        this.missedattacks = [];
        this.shipStorage = [];
    }
    populate(y,x,shiplength,array) {
        if (this.checkforOverLapp(y,x,shiplength)) {
            if(!this.checkforOverLapp(y,x,shiplength));
            else {y = (y < 10) ? y + 1 : 0;
            this.checkforOverLapp(y,x,shiplength); }
        }
        const ship = new Ship(shiplength,0,0);
        this.shipStorage.push(ship);
        let n=1;
        for(let i=0;i<shiplength;i++) {
            if(x+i<10) {
        this.grid[y][x+i] = ship;
            } else {
                this.grid[y][x-n] = ship;
                n++;
            }
            
        }
        
        if (array === ArrayOfCellsP1) {
        this.ShipDomDisplay(y,x,shiplength,array);
        }
    }
    recieveAttack(y,x) {
        if (this.grid[y][x]) {
            this.grid[y][x].hit();
            if(this.checkforWin()) {
                return 'the winner is ...'
            }
            
            return `Oh no! The ship was hit.`;
        }
        else {
            this.missedattacks.push([y,x]);
            return `The shot missed!`
        }
    }
    checkforWin() {
        let numberofsunkships = 0;
        for (let i = 0;i<this.shipStorage.length;i++) {
            if (this.shipStorage[i].isSunkBool) {
                numberofsunkships += 1;
            }
        }
        if (numberofsunkships === this.shipStorage.length) {
            return true;
        }
    }
    ShipDomDisplay(y,x,shiplength,array) {
        const string = Number(`${y}${x}`);
        let boo = Math.ceil(string / 10) * 10;
        
        let n=1;
        for(let i=0;i<shiplength;i++) {
           
            if((string+i)>=boo && (string-i)>0) {array[string-n].classList.add('shipcell'); n++}
            else {array[string+i].classList.add('shipcell')};
        }
    }
    resultInterpretation(result,found,array,y,x,) {
        if(result === 'Oh no! The ship was hit.') {
            array[found].classList.remove('shipcell');
            array[found].classList.add('HIT');
            this.grid[y][x] = null;

            
        }
        if (result === 'The shot missed!') {
            array[found].classList.add('MISS');
        }
        if(result === 'the winner is ...') {
            
            InputPlayerScreen.classList.remove('hide');
            GridPlayer1.innerHTML='';
            GridPlayer2.innerHTML='';
            ArrayOfCellsP1 = [];
            ArrayOfCellsP2 = [];
            ShowTurn.innerHTML = 'Turn: player1';
        }
    }
    checkforOverLapp(y,x,shiplength) {
        for(i=0;i<shiplength;i++) {
            if (this.grid[y][x+i]) {
                return true;
            }
        }
        return false
    }
}
class Players {
    constructor(name,AllowedToStrike) {
        this.name = name;
        this.Gameboard = new Gameboard;
        this.AllowedToStrike = AllowedToStrike;
    }
    StartComputerTurn() {
     setTimeout(() => {
        let initX = Math.floor(Math.random()*9);
        let initY = Math.floor(Math.random()*9);
     let found = initY*10+initX;
     while(!ArrayOfCellsP1[found].classList.contains('cellP1')) {
        initX = Math.floor(Math.random()*9);
        initY = Math.floor(Math.random()*9);
         found = initY*10+initX;
     }
    let result = player1.Gameboard.recieveAttack(initY,initX);
     if (result === 'the winner is ...') {alert(`the winner is Computer`)};
    player1.Gameboard.resultInterpretation(result,found,ArrayOfCellsP1,initY,initX,InputPlayerScreen);
    player2.AllowedToStrike = false;
    player1.AllowedToStrike = true;
    ShowTurn.innerHTML = `Turn: ${player1.name}`;
    ArrayOfCellsP1[found].classList.remove('cellP1');
    ArrayOfCellsP1[found].classList.add('nonavailable');

    },665)};
}


if (typeof module === 'object') {
    module.exports = {Gameboard,Players,Ship};
}