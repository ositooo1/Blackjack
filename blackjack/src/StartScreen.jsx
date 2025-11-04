import { useState } from 'react'

function StartScreen({onStart}) {
  const [numDecks, setNumDecks  ] = useState(1)

  return (
    <>
    <div className="start-screen">
      <h1>Blackjack</h1>
      <label>
        Cantidad de mazos:
        <input
          type="number"
          min="1"
          max="6"
          value={numDecks}
          onChange={(e) => setNumDecks(e.target.value)}
        />
      </label>
      <button onClick={() => onStart(numDecks)}>Comenzar partida</button>
    </div>
    
    </>
  )
}

export default StartScreen
