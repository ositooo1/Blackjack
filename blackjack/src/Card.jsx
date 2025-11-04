function Card({ card, hidden }) {
  return (
    <img
      src={hidden ? "https://deckofcardsapi.com/static/img/back.png" : card.image}
      alt="card"
      className="card"
    />
  );
}

export default Card;
