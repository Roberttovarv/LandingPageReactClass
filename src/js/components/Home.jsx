import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import { Navbar } from "./Navbar";
import { Card } from "./Card";

//create your first component
const Home = () => {

	return (
		<div className="text-center">
			<Navbar nombreAPP={"Lil Napoles"} />
			<h1>Hola</h1>
			<Card 
				nombre={"Lil Napoles"} 
				description={"Rapero urbano"} 
				imageURL={"https://revistasantiago.cl/cms/wp-content/uploads/2022/02/schoolly-d.jpg"} 
			/>

		</div>

	);
};

export default Home;