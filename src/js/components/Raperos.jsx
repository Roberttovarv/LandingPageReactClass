import { Card } from "./Card";

export const Raperos = () => {
const raperos = [
  { nombre: "Tupac Shakur", ciudad: "Los Ángeles" },
  { nombre: "The Notorious B.I.G.", ciudad: "Nueva York" },
  { nombre: "Eminem", ciudad: "Detroit" },
  { nombre: "Kendrick Lamar", ciudad: "Compton" },
  { nombre: "Jay-Z", ciudad: "Brooklyn" },
  { nombre: "Drake", ciudad: "Toronto" },
  { nombre: "Nas", ciudad: "Queens" },
];

    return (
        <>
        {raperos.map((rapero, index) => (
            <div className="d-flex m-2" key={index}>
                <Card name={rapero.nombre} description={rapero.ciudad} />
            </div>
        ))}
        </>
    )
}