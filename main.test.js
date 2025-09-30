const {Gameboard,Players,Ship} = require('./main.js') 

it('array test', () => {
    const Player1 = new Players();
    Player1.Gameboard.populate(1,0,2);
    expect(Player1.Gameboard.grid[1][1]).toBeInstanceOf(Ship);
})

it('ship hit tests', () => {
const Player1 = new Players();
    Player1.Gameboard.populate(1,0,2);
    expect(Player1.Gameboard.recieveAttack(1,1)).toBe('Oh no! The ship was hit at y:1 and x:1');
    expect(Player1.Gameboard.grid[1][1].NumberofTakenHits).toBe(1);
})
it('ship miss tests', () => {
const Player1 = new Players();
    Player1.Gameboard.populate(1,0,2);
    Player1.Gameboard.recieveAttack(9,8);
    console.log(Player1.Gameboard.missedattacks);
    expect(Player1.Gameboard.missedattacks).toContainEqual([9,8]);
})
it('ship has been sunk',() => {
    const Player1 = new Players();
    Player1.Gameboard.populate(1,0,2);
    Player1.Gameboard.recieveAttack(1,0);
    Player1.Gameboard.recieveAttack(1,1);
    expect(Player1.Gameboard.grid[1][0].isSunkBool).toBe(true);
    expect(Player1.Gameboard.checkforWin()).toBe(true);
    expect(Player1.Gameboard.recieveAttack(1,1)).toBe('the winner is ...');
})