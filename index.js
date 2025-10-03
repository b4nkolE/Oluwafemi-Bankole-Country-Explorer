//const axios = require("axios");

// import axios from "axios";



// axios.get("https://restcountries.com/v3.1/all?fields=name,flags")
// .then (res => {
//     console.log(res.data);
// })
// .catch (err => {
//     console.log(err);
// });



const searchBar = document.querySelector(".search-bar");
const searchBtn = document.querySelector(".search-btn");
const DisplayAllCountries = document.querySelector(".display-All");
const byRegions = document.querySelector("#regions");
const emptyContainer = document.querySelector(".container")


searchBtn.addEventListener("click", getOneCountry);

async function getOneCountry(){
    emptyContainer.innerHTML="";

    const theCountry = searchBar.value.trim();

    if(!theCountry){
        emptyContainer.innerHTML = "<p>Enter a country name";
        return;
    }

    try{
        const res = await axios.get(`https://restcountries.com/v3.1/name/${theCountry}?fields=name,region,maps,population,flags`);
        const c = res.data[0];

        const cCard = document.createElement("div")
        cCard.style.border = "2px solid #cb59e7ff";
        cCard.style.padding = "15px"
        cCard.style.margin =  "15px"
        cCard.style.width = "350px"

        cCard.innerHTML = `
        <img src="${c.flags.png}" alt="Flag of ${c.name.common}" width="100">
        <h3>${c.name.common}</h3>
        <p><strong>Region:</strong>${c.region}<p>
        <p><strong>population:</strong>${c.population.toLocaleString()}<p>
        `;
        emptyContainer.appendChild(cCard);

        // const mapButton = document.getElementById("button");


        // mapButton.innerHTML = `<p><a><href = "${c.maps.googleMaps}" target = "_blank">Show Map</a></p>`

        // cCard.appendChild(mapButton);
    } catch (err){
        console.error("Error Fetching Country:", err.message);
        emptyContainer.innerHTML = `<p>FAILED TO GET COUNTRY</p>`;
    }

}

function createCountryCard(c){
    const card = document.createElement("div")
        card.style.border = "2px solid #cb59e7ff";
        card.style.padding = "15px"
        card.style.margin =  "15px"
        card.style.width = "350px"


        
        card.innerHTML = `
        <img src="${c.flags.png}" alt="Flag of ${c.name.common}" width="100">
        <h3>${c.name.common}</h3>
        <p><strong>Region:</strong>${c.region}</p>
        <p><strong>population:</strong>${c.population.toLocaleString()}</p>
        `;
        // emptyContainer.appendChild(card);
        return card
}

DisplayAllCountries.addEventListener("click", getAllCountries);

async function getAllCountries(){
    emptyContainer.innerHTML = "";

    try{
        const res = await axios.get("https://restcountries.com/v3.1/all?fields=name,region,maps,population,flags");
        const allCountries = res.data;

        allCountries.forEach((country) => {
            const card = createCountryCard(country);
            emptyContainer.appendChild(card);
        });


    } catch(err){
        console.error("Error fetching counries:" + err.message);
        emptyContainer.innerHTML = `<p>FAILED TO GET COUNTRIES</p>`;
    }

}

byRegions.addEventListener("change", async () => {
    const selectedRegions = byRegions.value;
    emptyContainer.innerHTML = "";

    if(!selectedRegions){
        return;
    }
    try{

        const res = await axios.get(`https://restcountries.com/v3.1/region/${selectedRegions}?fields=name,region,maps,population,flags`);
        const regionalCountries = res.data

          if (regionalCountries.length === 0){
            emptyContainer.innerHTML = `<p>FAILED TO GET COUNTRIES FOR REGION</p>`;
            return;
        }
       
        regionalCountries.forEach((country) => {
            const card = createCountryCard(country);
            emptyContainer.appendChild(card);
        });

       

    } catch (err){
        console.error("Error fetching counries:" + err.message);
        emptyContainer.innerHTML = `<p>FAILED TO GET COUNTRIES FOR REGION</p>`;
    }
});



