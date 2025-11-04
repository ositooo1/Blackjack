import { useState } from "react";
import StartScreen from "./StartScreen";
import Game from "./Game";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);
  const [numDecks, setNumDecks] = useState(1);

  return (
    <div className="App">
      {!started ? (
        <StartScreen
          onStart={(n) => {
            setNumDecks(n);
            setStarted(true);
          }}
        />
      ) : (
        <Game numDecks={numDecks} onRestart={() => setStarted(false)} />
      )}
    </div>
  );
}

export default App;
