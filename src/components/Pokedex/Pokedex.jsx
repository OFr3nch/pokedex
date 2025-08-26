import { useState, useEffect } from "react";
import "./Pokedex.css"

export default function Pokedex() {
    const [pokemons, setPokemons] = useState([]);

    async function buscarPokemons() {
        const resposta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1025");
        const dados = await resposta.json();
        setPokemons(dados.results);
    }
    useEffect(() => {
        buscarPokemons()
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Lista de Pokemons</h1>
            <ul className="poke_grid">
                {pokemons.map((pokemon, index) => (
                    <li className="poke_list" key={pokemon.id}>
                        <h3>{pokemon.name}</h3>
                        <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                            alt={pokemon.name} />
                    </li>
                ))}
            </ul>
        </div>
    );

}