import { API_KEY } from "./config/config.js";

const countryInfo = document.getElementById("country-info");

async function fetchCountry(country) {
	const baseUrl = `https://api.restcountries.com/countries/v5/names.common/${country}`;

	let response = await fetch(baseUrl, {
		headers: {
			Authorization: `Bearer ${API_KEY}`,
		},
	});
	if (!response.ok) {
		throw new Error(response.status);
	}
	const data = await response.json();

	return data.data.objects[0];
}

async function fetchCountryByCountryCode(border) {
	const response = await fetch(
		`https://api.restcountries.com/countries/v5/code?q=${border}`,
		{
			headers: {
				Authorization: `Bearer ${API_KEY}`,
			},
		},
	);

	if (!response.ok) {
		throw new Error(response.status);
	}
	const data = await response.json();

	let countryDataByCode = data.data.objects[0];
	return countryDataByCode;
}

const form = document.getElementById("countryForm");
form.addEventListener("submit", (e) => {
	e.preventDefault();
});

async function renderCountryData() {
	try {
		const country = document.querySelector("input").value;
		if (!country) {
			console.log("Country name is required");
			return;
		}

		const countryData = await fetchCountry(country);
		if (!countryData) {
			document.getElementById("countryNotFoundMessageContainer").innerHTML = `
				<p id='countryNotFoundMessage' style='color:red'>Country Not Found</p>
			`;

			setTimeout(() => {
				document.getElementById("countryNotFoundMessageContainer").textContent =
					"";
			}, 3000);
			return;
		}

		/* COUNTRY NAME */
		const countryName = countryData.names.official;

		document.getElementById("countryNameContainer").innerHTML = `
			<h2 id='countryName'>${countryName}</h2>
		`;

		/* COUNTRY IMAGE */
		const countryImage = Object.values(countryData.flag)[5];
		document.getElementById("countryFlagImageContainer").innerHTML = `
			<img id='countryFlagImage' src=${countryImage} alt= 'Flag of ${countryData.names.common}'/>
		`;

		/* CAPITAL CITY */
		document.getElementById("capitalCityContainer").innerHTML = `
			<p id='capitalCityText'>Capital City: <span id='capitalCity'>${countryData.capitals[0].name}</span></p>
		`;

		/* POPULATION */
		document.getElementById("populationContainer").innerHTML = `
			<p id='populationText'>Population: <span id='populationNumber'>${countryData.population.toLocaleString("en-US")}</span></p>
		`;

		/* CONTINENT */
		const continents = countryData.continents;
		const continentsContainer = document.getElementById("continentsContainer");

		if (continents.length > 1) {
			continentsContainer.innerHTML = `
			<p id='continentText'>Continent(s): <span id='continent'>${continents[0]}, ${continents[1]} ${continents[2] ? `, ${continents[2]}` : ""}</span></p>
			`;
			return;
		}

		continentsContainer.innerHTML = `
			<p id='continentText'>Continent(s): <span id='continent'>${continents[0]}</span></p>
		`;

		/* NATIVE NAME */
		const nativeNames = countryData.names.native;
		const nativeNamesArrays = Object.values(nativeNames);

		document.getElementById("nativeNamesContainer").innerHTML = `
			<dl>
				<dt>Native Country Name: </dt>
				<dd>Common Name: <span id='commonCountryName'>${nativeNamesArrays[0]["common"]}</span></dd>
				<dd>Official Name: <span id='officialCountryName'>${nativeNamesArrays[0]["official"]}</span></dd>
			</dl>
		`;

		// /* CURRENCY */
		const currencyArray = countryData.currencies;

		document.getElementById("currencyContainer").innerHTML = `
			<dl>
				<dt>Currency: </dt>
				<dd id='currencyNameText'>* Name(s): <span id='currencyName'>${currencyArray[0]["name"]} ${currencyArray[1] ? `& ${currencyArray[1]["name"]}` : ""}</span></dd>
				<dd id='currencyCodeText'>* Code(s): <span id='currencyCode'>${currencyArray[0]["code"]} ${currencyArray[1] ? `, ${currencyArray[1]["code"]}` : ""}</span></dd>
				<dd id='currencySymbolText'>* Symbol: <span id='currencySymbol'>${currencyArray[0]["symbol"]} ${currencyArray[1] ? `, ${currencyArray[1]["symbol"]}` : ""}</span></dd>
			</dl>
		`;

		/* LANGUAGES */
		const languagesArray = countryData.languages;
		const languagesContainer = document.getElementById("languagesContainer");

		languagesContainer.innerHTML = `
				<dl>
					<dt>Language(s): </dt>
					${languagesArray
						.map((lang) => {
							return `<dd>* ${lang.name}</dd>`;
						})
						.join("")}
				</dl>
			`;

		/* MEASUREMENT UNITS */
		const unitsObject = countryData.units;

		document.getElementById("measurementUnitsContainer").innerHTML = `
			<dl>
				<dt>Units: </dt>
				<dd>* Measurement System: ${unitsObject["measurement_system"]}</dd>
				<dd>* Temperature Scale: ${unitsObject["temperature_scale"]}</dd>
			</dl>
		`;

		/* DRIVING SIDE */
		const drivingSide = countryData.cars["driving_side"];

		document.getElementById("drivingSideContainer").innerHTML = `
			<p>Driving Side: ${drivingSide}</p>
		`;

		/* BORDER COUNTRIES */
		const countryText = document.querySelector("input").value;
		const data = await fetchCountry(countryText);
		const borderCountriesArray = data.borders;

		document.getElementById("borderButtonsContainer").innerHTML = `
			<h3>Border Countries: </h3>
			${
				borderCountriesArray && borderCountriesArray.length > 0
					? borderCountriesArray
							.map((border) => {
								return `<button>${border}</button>`;
							})
							.join("")
					: `<p style='color:red'>No border countries</p>`
			}
		`;
	} catch (e) {
		console.log(`An error occurred: -> '${e}'`);
	}
}

const searchBtn = document.querySelector(".btn");
searchBtn.addEventListener("click", async () => {
	try {
		await renderCountryData();

		// 	borderBtn.addEventListener("click", async (e) => {
		// 		let data = await fetchCountryByCountryCode(border);
		// 		let countryName2 = await data.names.common;

		// 		const borderCountries = await data.borders;
		// 		console.log(borderCountries);

		// 		document.querySelector("input").value = await countryName2;
		// 		await renderCountryData();

		// 		const borderBtnsDiv = document.createElement("div");
		// 		borderBtnsDiv.id = "border-buttons";

		// 		let borderTitle = document.createElement("h3");
		// 		borderTitle.textContent = "Border Countries: ";
		// 		borderBtnsDiv.appendChild(borderTitle);

		// 		for (let borderCountry of borderCountries) {
		// 			let borderBtn = document.createElement("button");
		// 			borderBtn.className = "search-btn";
		// 			borderBtn.textContent = borderCountry;
		// 			borderBtnsDiv.appendChild(borderBtn);

		// 			countryInfo.appendChild(borderBtnsDiv);
		// 		}

		// 		document.querySelector("input").value = "";
		// 	});
		// }

		document.querySelector("input").value = "";
	} catch (e) {
		console.log(`Error -> '${e}'`);
	}
});
