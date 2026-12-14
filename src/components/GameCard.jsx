import { useState } from "react";

function GameCard({ game }) {
  const [details, setDetails] = useState(false);

  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <button
          className="btn btn-primary"
          onClick={() => setDetails(!details)}
        >
          Szczegóły
        </button>
        {details && (
          <div className="mt-3">
            <p>
              <img className="game-card-image" src={game.image}></img>
            </p>
            <p className="card-text game-card-genre">Gatunek: {game.genre}</p>
            <p className="card-text game-card-price">Cena: {game.price}</p>
            <p className="card-text game-card-year">Rok: {game.year}</p>
            <p className="card-text game-card-description">
              Opis: {game.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default GameCard;
