const weatherform=document.querySelector(".weatherform");
const cityinput=document.querySelector(".cityinput");
const card=document.querySelector(".card");
const apikey="efc40d770f88c45c9601b6769c7f4c5a";

weatherform.addEventListener("submit", async event =>{
    event.preventDefault();

    const city = cityinput.value;
    if(city){
        try{
            const weatherdata = await getweatherdata (city);
            displayweatherinfo(weatherdata);




        }
        catch (error){
            console.error(error);
            displayerror(error);


        }
        

    }
    else{ 
        displayerror("please enter a city");
    }

});
async function getweatherdata(city){

    const apiurl =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
    const response =await fetch(apiurl);
    if(! response.ok){
        throw new error("could not fetch weather data");
    }
    return await response.json();

}
function displayweatherinfo(data){
    const{name:city,
        main:{temp,humidity},
        weather:[{description,id}]}=data;
    card.textContent="";  
    card.style.display="flex"; 

    
    const citydisplay=document.createElement("h1");
    const tempdisplay=document.createElement("p");
    const humiditydisplay=document.createElement("p");
    const descdisplay=document.createElement("p");
    const weatheremoji=document.createElement("p");

    citydisplay.textContent=city;
    tempdisplay.textContent=`${(temp-273.5).toFixed(1)}c`;
    humiditydisplay.textContent=`Humidity:${humidity}%`;
    descdisplay.textContent=description;

    tempdisplay.classList.add("tempdisplay");
    citydisplay.classList.add("citydisplay");
    humiditydisplay.classList.add("humiditydisplay");
    descdisplay.classList.add("descdisplay");



    card.appendChild(citydisplay);
    card.appendChild(tempdisplay);
    card.appendChild(humiditydisplay);
    card.appendChild(descdisplay);

}
function weatheremoji(weatherid){

}

function displayerror(message){ 

    const errordisplay =document.createElement("P");
    errordisplay.textContent=message;
    errordisplay.classList.add("errordisplay");

    card.textContent = "";
    card.style.display ="flex";
    

    card.appendChild(errordisplay);





}