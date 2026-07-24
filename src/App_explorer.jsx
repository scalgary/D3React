import { useState } from "react";

import "./App.css";
import Badge from "./Badge";
import Card from "./Card";
import { typeColors } from "./typeColors";
import { BarPlot } from "./ResponsiveBar";

// // `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`

function App() {
  const pokemons = [
    { id: 1, name: "Bulbasaur", type: "Grass", hp: 45, attack: 49 },
    { id: 4, name: "Charmander", type: "Fire", hp: 39, attack: 52 },
    { id: 7, name: "Squirtle", type: "Water", hp: 44, attack: 48 },
    { id: 25, name: "Pikachu", type: "Electric", hp: 35, attack: 55 },
    { id: 6, name: "Charizard", type: "Fire", hp: 78, attack: 84 },
    { id: 9, name: "Blastoise", type: "Water", hp: 79, attack: 83 },
    { id: 3, name: "Venusaur", type: "Grass", hp: 80, attack: 82 },
    { id: 150, name: "Mewtwo", type: "Psychic", hp: 106, attack: 110 },
    { id: 39, name: "Jigglypuff", type: "Normal", hp: 115, attack: 45 },
    { id: 143, name: "Snorlax", type: "Normal", hp: 160, attack: 110 },
    { id: 94, name: "Gengar", type: "Ghost", hp: 60, attack: 65 },
    { id: 131, name: "Lapras", type: "Water", hp: 130, attack: 85 },
    { id: 133, name: "Eevee", type: "Normal", hp: 55, attack: 55 },
    { id: 149, name: "Dragonite", type: "Dragon", hp: 91, attack: 134 },
    { id: 59, name: "Arcanine", type: "Fire", hp: 90, attack: 110 },
    { id: 65, name: "Alakazam", type: "Psychic", hp: 55, attack: 50 },
    { id: 68, name: "Machamp", type: "Fighting", hp: 90, attack: 130 },
    { id: 76, name: "Golem", type: "Rock", hp: 80, attack: 120 },
    { id: 130, name: "Gyarados", type: "Water", hp: 95, attack: 125 },
    { id: 148, name: "Dragonair", type: "Dragon", hp: 61, attack: 84 },
  ];

  const [sortOption, setSortOption] = useState("alphabetical");
  const [selectedType, setSelectedType] = useState("All");

  // Option retrun type
  const return_type = (n) => {
    return n.type;
  };
  const return_alltypes = pokemons.map(return_type);
  const distinct_types = [...new Set(return_alltypes)];
  // filtered Pokemons by type
  const filteredPokemons =
    selectedType === "All"
      ? pokemons
      : pokemons.filter((p) => p.type === selectedType);
  // sorted the filtered pokemomns
  const sortedPokemons = [...filteredPokemons].sort((a, b) => {
    if (sortOption === "alphabetical") return a.name.localeCompare(b.name);
    if (sortOption === "hp-asc") return a.hp - b.hp;
    if (sortOption === "hp-desc") return b.hp - a.hp;
    if (sortOption === "attack-asc") return a.attack - b.attack;
    if (sortOption === "attack-desc") return b.attack - a.attack;
    return 0;
  });
  // Sprite image URL pattern:
  // `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
  return (
    <>
      <div id="header">Pokemon Explorer</div>
      <BarPlot />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, padding: 20 }}>
        <button
          className={`type-button ${selectedType === "All" ? "selected" : ""}`}
          style={{ backgroundColor: "grey", color: "white" }}
          onClick={() => setSelectedType("All")}
        >
          All
        </button>

        {distinct_types.map((type) => (
          <button
            key={type}
            className={`type-button ${selectedType === type ? "selected" : ""}`}
            style={{
              backgroundColor:
                selectedType === type ? typeColors[type] : "white",
              color: selectedType === type ? "white" : typeColors[type],
              borderColor: typeColors[type],
            }}
            onClick={() => setSelectedType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 8,
        }}
      >
        <label htmlFor="sort-select">Sort by:</label>
        <select
          id="sort-select"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="sort-dropdown"
        >
          <option value="alphabetical">Alphabetical</option>
          <option value="hp-asc">HP ↑</option>
          <option value="hp-desc">HP ↓</option>
          <option value="attack-asc">Attack ↑</option>
          <option value="attack-desc">Attack ↓</option>
        </select>
      </div>

      <div className="cards-container">
        {sortedPokemons.map((p) => (
          <Card
            title={p.name}
            image={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`}
            attack={p.attack}
            hp={p.hp}
            type={p.type}
          />
        ))}
      </div>
    </>
  );
}

export default App;
