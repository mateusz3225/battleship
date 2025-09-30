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
        
        //if (array === ArrayOfCellsP1) {
        this.ShipDomDisplay(y,x,shiplength,array);
        //}
    }
    recieveAttack(y,x) {
        if (this.grid[y][x]) {
            this.grid[y][x].hit();
            if(this.checkforWin()) {
                return 'the winner is ...'
            }
            //alert(`Oh no! The ship was hit.`);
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
            alert(`the winner is! I dont know yet`);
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
    TurnBasedLogic() {
       
    }
}
//const Player1 = new Players;
//const Player2 = new Players;
// 0-9  (y,x,length)
//Player1.Gameboard.populate(0,1,2); //y = 1
//Player1.Gameboard.populate(2,1,3); //y = 2
//Player1.Gameboard.populate(3,1,4); //y = 3

if (typeof module === 'object') {
    module.exports = {Gameboard,Players,Ship};
}