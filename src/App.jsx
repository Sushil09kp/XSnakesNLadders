import { useState } from "react";
import "./App.css";

const LADDERS = { 4: 14, 9: 31, 20: 38, 28: 84, 40: 59, 63: 81, 71: 91 };
const SNAKES = { 17: 7, 54: 34, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 99: 78 };

// Serpentine board: upar 100...91, uske neeche 81...90, sabse neeche 1...10
const CELLS = Array.from({ length: 10 }, (_, row) => {
  const top = 100 - row * 10;
  const numbers = Array.from({ length: 10 }, (_, i) => top - i);
  return row % 2 === 0 ? numbers : numbers.reverse();
}).flat();

function App() {
  const [positions, setPositions] = useState([1, 1]);
  const [turn, setTurn] = useState(0); // 0 = P1, 1 = P2
  const [dice, setDice] = useState(0);
  const [winner, setWinner] = useState(null);
  const gameOver = winner !== null;

  const rollDice = () => {
    if (gameOver) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    setDice(roll);

    let next = positions[turn] + roll;
    if (next > 100) next = positions[turn]; // exact 100 chahiye
    else next = LADDERS[next] || SNAKES[next] || next;

    setPositions(positions.map((p, i) => (i === turn ? next : p)));

    if (next === 100) {
      setWinner(turn);
      setDice(0);
    } else {
      setTurn(1 - turn);
    }
  };

  const reset = () => {
    setPositions([1, 1]);
    setTurn(0);
    setDice(0);
    setWinner(null);
  };

  let buttonText = "🎲 Roll Dice";
  if (gameOver) buttonText = "🎲 Roll Dice (0)";
  else if (dice) buttonText = `🎲 Roll Dice (${dice})`;

  return (
    <main className="card">
      <h1>Snake &amp; Ladders</h1>

      <div className="info">
        {gameOver ? (
          <div className="result">
            <span className="win">🏆 Player {winner + 1} wins!</span>
            <span>😢 Player {2 - winner} loses</span>
          </div>
        ) : (
          <div>
            Turn: <span className={`token p${turn + 1}`}>P{turn + 1}</span>
          </div>
        )}
        <div className="legend">
          <span className="dot p1" /> P1 <span className="dot p2" /> P2
        </div>
      </div>

      <div className="board">
        {CELLS.map((n) => (
          <div className="cell" key={n}>
            <div className="cell-top">
              <span>{n}</span>
              {LADDERS[n] && <span className="ladder">→ {LADDERS[n]}</span>}
              {SNAKES[n] && <span className="snake">→ {SNAKES[n]}</span>}
            </div>
            <div className="tokens">
              {positions.map(
                (p, i) =>
                  p === n && (
                    <span key={i} className={`token p${i + 1}`}>
                      P{i + 1}
                    </span>
                  )
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="actions">
        <button
          type="button"
          className="roll"
          onClick={rollDice}
          disabled={gameOver}
        >
          {buttonText}
        </button>
        <button type="button" className="reset" onClick={reset}>
          Reset
        </button>
      </div>

      <p className="rule">
        Exact 100 is required to win. Land on a <b>ladder</b> to climb up, a{" "}
        <b>snake</b> to slide down.
      </p>
    </main>
  );
}

export default App;