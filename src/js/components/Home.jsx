import React, { useState } from "react";
import { Card } from "./Card";
import { Navbar } from "./Navbar";
import { Raperos } from "./Raperos";


//create your first component
const Home = () => {
	const [counter, setCounter] = useState(0)
	return (

		<>
			<Navbar />
			<div className="d-flex justify-content-center m-auto">

				<h1 className="text-center">{counter}</h1>
				<br/>
				<button onClick={()=> setCounter(counter -1)}>-</button>
				<button onClick={() => setCounter(counter +1)}>+</button>
			</div>
			<Raperos />


		</>
	);
};

export default Home;