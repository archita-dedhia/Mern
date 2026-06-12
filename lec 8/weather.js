let checkCity = () =>
{
    let citybox = document.getElementById("city");
    let city = citybox.value;
    if(city=="")
    {
        alert("City cannot be empty");
        return;
    }
    fetchWeather(city);
}

let fetchWeather = async(city) =>
{
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6ed570ac911dad2a255e2965a53ced74&units=metric`);
    let data = await response.json();
    showWeather(data);
}

let showWeather = (data)=>
{
    console.log(data);
}