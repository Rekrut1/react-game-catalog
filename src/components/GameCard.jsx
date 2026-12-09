import { useState } from "react";

function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry
  const [details, setDetails] = useState(false)

  return (
    <div className="card game-card">
      <div className="card-body">
        
        <h5 className="card-title game-card-title">{game.title}</h5>
        <button className="btn btn-primary" onClick={() => setDetails(!details)}>Szczegóły</button>
        {details && (
          <div className="mt-3">
            <p><img src = {game.image}></img></p>
            <p className="card-text">Gatunek: {game.genre}</p>
            <p className="card-text">Cena: {game.price}</p>
            <p className="card-text">Rok: {game.year}</p>
            <p className="card-text">Opis: {game.description}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default GameCard;
