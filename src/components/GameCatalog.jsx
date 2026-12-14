import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import { useState } from "react";

function GameCatalog({ games }) {
  const [wyszukiwarka, setWyszukiwarka] = useState("");
  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(wyszukiwarka.toLowerCase()),
  );

  return (
    <div className="game-catalog">
      <SearchBar searchText={wyszukiwarka} onSearchChange={setWyszukiwarka} />
      <div className="row game-list">
        {filteredGames.map((game) => (
          <div key={game.id} className="col-12 col-md-6 col-lg-4">
            <GameCard game={game}></GameCard>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GameCatalog;
