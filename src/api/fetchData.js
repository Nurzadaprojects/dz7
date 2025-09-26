import axios from "axios";

export const fetchPokemons = async () => {
    const res = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=10");
    return res.data.results;
};

export const fetchCountries = async () => {
    const res = await axios.get("https://restcountries.com/v3.1/all");
    return res.data;
};

export const fetchPlanets = async () => {
    const res = await axios.get("https://api.le-systeme-solaire.net/rest/bodies/");
    return res.data.bodies.slice(0, 10);
};

export const fetchJokes = async () => {
    const res = await axios.get("https://official-joke-api.appspot.com/random_ten");
    return res.data;
};
