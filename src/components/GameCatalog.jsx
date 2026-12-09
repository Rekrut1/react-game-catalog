import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import { useState } from "react";

function GameCatalog({ games }) {
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)
  // TODO: wyświetlić wszystkie gry zamiast jednej (map)
  const [wyszukiwarka, setWyszukiwarka] = useState("")
  const filteredGames = games.filter((game) => game.title.toLowerCase().includes(wyszukiwarka.toLowerCase()))

  return (
    <div className="game-catalog">
      <SearchBar searchText={wyszukiwarka} onSearchChange={setWyszukiwarka}/>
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
