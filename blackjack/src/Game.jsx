import { useEffect, useState } from "react";
import Card from "./Card";

function Game({ numDecks, onRestart }) {
  const [deckId, setDeckId] = useState(null);
  const [playerCards, setPlayerCards] = useState([]);
  const [dealerCards, setDealerCards] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState("");

  // Función para obtener el valor de una carta
  const getCardValue = (card) => {
    if (["KING", "QUEEN", "JACK"].includes(card.value)) return 10;
    if (card.value === "ACE") return 11;
    return parseInt(card.value);
  };

  const getHandValue = (cards) => {
    let total = cards.reduce((sum, c) => sum + getCardValue(c), 0);
    let aces = cards.filter((c) => c.value === "ACE").length;
    while (total > 21 && aces > 0) {
      total -= 10; // As pasa a valer 1
      aces--;
    }
    return total;
  };

  // Nueva baraja
  useEffect(() => {
    fetch(`https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=${numDecks}`)
      .then((res) => res.json())
      .then((data) => {
        setDeckId(data.deck_id);
      });
  }, [numDecks]);

  // Repartir cartas iniciales
  useEffect(() => {
    if (deckId) {
      fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=4`)
        .then((res) => res.json())
        .then((data) => {
          setPlayerCards([data.cards[0], data.cards[2]]);
          setDealerCards([data.cards[1], data.cards[3]]);
        });
    }
  }, [deckId]);

  const handleHit = async () => {
    const res = await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=1`);
    const data = await res.json();
    const newCards = [...playerCards, data.cards[0]];
    setPlayerCards(newCards);

    if (getHandValue(newCards) > 21) {
      setMessage("Te pasaste, gana el crupier 😢");
      setGameOver(true);
    }
  };

  const handleStand = async () => {
    let dealer = [...dealerCards];
    while (getHandValue(dealer) < 17) {
      const res = await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=1`);
      const data = await res.json();
      dealer.push(data.cards[0]);
    }
    setDealerCards(dealer);

    const playerValue = getHandValue(playerCards);
    const dealerValue = getHandValue(dealer);

    if (dealerValue > 21 || playerValue > dealerValue) {
      setMessage("¡Ganaste! 🥳");
    } else if (playerValue < dealerValue) {
      setMessage("Gana el crupier 😔");
    } else {
      setMessage("Empate 🤝");
    }

    setGameOver(true);
  };

  return (
    <div className="game">
      <h2>Crupier</h2>
      <div className="hand">
        {dealerCards.map((card, i) => (
          <Card key={i} card={card} hidden={!gameOver && i === 0} />
        ))}
      </div>

      <h2>Jugador</h2>
      <div className="hand">
        {playerCards.map((card, i) => (
          <Card key={i} card={card} />
        ))}
      </div>

      {!gameOver ? (
        <div className="actions">
          <button onClick={handleHit}>Pedir carta</button>
          <button onClick={handleStand}>Plantarse</button>
        </div>
      ) : (
        <>
          <p>{message}</p>
          <button onClick={onRestart}>Volver al inicio</button>
        </>
      )}
    </div>
  );
}

export default Game;
