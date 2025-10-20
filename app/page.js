import Image from "next/image";
import PokeBola from "./poke_ball.png"
import './App.css';

async function PokePage({pokemon}) {
  const connectAPI = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
  const data = await connectAPI.json();
  return (
    <div className="flex flex-col justify-center items-center mt-8">
      <Image src={PokeBola} width={300} height={300} alt="pokebola" />
      <Image src={data["sprites"]["other"]["official-artwork"]["front_default"]} width={200} height={200} id="pokeimg" alt="pokebola" />
      <h1 className="text-xl mb-3 font-semibold text-black capitalize" id="title">{data["name"]}</h1>
    </div>
  );
}
function SearchForm(){
  return(
    <form className="flex flex-col justify-center items-center mt-2">
      <input name="pesquisaPokemon" className="bg-white rounded-sm border-indigo-600 border mb-3 w-lg" />
      <button type="submit" className="bg-indigo-600 hover:bg-indigo-800 text-white font-bold py-2 px-4 rounded">Search</button>
    </form>
  )
}


export default function Home() {

  return (
    <div className="flex flex-col justify-center items-center mt-8">
      <h1 className="text-xl mb-3 font-semibold text-indigo-600">Felidex</h1>
      <SearchForm />
      <PokePage pokemon={200}/>
    </div>
  );
}

