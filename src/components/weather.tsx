import React, { useEffect, useState } from 'react'
import axios, { AxiosResponse } from 'axios'

interface WeatherData{
  name : string
  main :{
  temp: number
  humidity: number   
  }
  wind: {
    speed : number
  }
}



const weatherApp = () => {
const [city, setCityChange] = useState("");
const [cityWeather, setCityWeather] = useState<WeatherData>();
const [showFavs, setShowFavs] = useState(false)
const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem("favCities")||"")||[])  


function chageCityFun(event: React.ChangeEvent<HTMLInputElement> ){
    setCityChange(event.target.value)
  }

  function deleteFav(cityName: string) {
    const delFavs = favorites.filter((city:String) => city != cityName);
    
    setFavorites(delFavs);
    localStorage.setItem("favCities", JSON.stringify(delFavs));
}


  function addToFav( ){
      if (!city) {
  alert("Please add city name ");
  return;
}
      const result= localStorage.getItem("favCities")
      let existingFavs:string[]=[];
      

  if (result !== null) {
    existingFavs = JSON.parse(result);
  }
  if (existingFavs.includes(city)) return;
if (existingFavs.includes(city)) {
  alert("City already in favourites");
  return;
}

    existingFavs.push(city)
  //  console.log( result,'fav')
    localStorage.setItem("favCities",JSON.stringify(existingFavs))
    setFavorites(existingFavs)
  }


async   function  getWeather(cityName?:string){
  if (!city) {
  alert("Please add city name to Check Weather ");
  return;
}
  const response: AxiosResponse<WeatherData, any, {}> = await axios.get<WeatherData>(`https://api.openweathermap.org/data/2.5/weather?q=${cityName||city}&appid=6eb9557566b250af111684a764ff7669&units=metric`)
        setCityWeather(response.data)     
    }
  
    return (
    <div className=' bg-gray-500 h-105 rounded-3xl w-150      
      p-3'>
    <div className=' min-w-full 
    h-15 flex justify-center items-center
     '> 
        <input type="text" className='
        bg-black text-amber-50 rounded-2xl 
        py-1 px-2.5 m-2  placeholder:px-2 ' 
        placeholder='Search city' 
        value={city}
        onChange={ chageCityFun }
        />

        {/* button */}
        
        <button className='border-2 px-2 
        m-2 rounded-2xl active:scale-97' onClick={()=>getWeather()} >       
        Search </button>
         <button  className='border-2 px-2 
          rounded-2xl active:scale-97'
          onClick={addToFav}>
          F
          </button>

        </div>
        <div className=' h-20 w-full flex  p-1.5  items-center justify-center'>
        <div className='h-full w-full p-3.5 flex items-center justify-center' > 
        {cityWeather && 
        <div className=' w-40 h-15 ' >
        <h2 className='text-5xl m-1.5 text-black antialiased '>{cityWeather.main.temp}</h2>
        <h2 className=' text-black'> <span className=' text-black px-2 py-1 antialiased '>Result form : </span>
        <span className='text-white py-1 antialiased 1.5' >{cityWeather.name}  </span></h2>
        </div>
        }
        </div>
        </div>
        <div className='h-25 bg-black rounded-2xl mt-5 flex justify-around items-center ' > 
        {cityWeather && 
        <div className=' w-full h-15' >
       
        <div className=' border-y-white-700 flex justify-around items-center'>
        <p className='text-1xl px-10 text-white ' >Humidity:
        </p>  <br />
        <p>{cityWeather.main.humidity}%</p> 
        </div>
        <div className=' border-t border-white-500 flex justify-around items-center'>
        <p className='text-1xl px-10 text-white ' >Wind Speed:
        </p>  <br />
        <p>{cityWeather.wind.speed}Metre/Sec</p> 
        </div>
        </div>
        
        }
        </div>

        <div className='  
        h-30  '>
         <p
  className=" m-1 px-3 py-1" 
  >
  favorite citys
</p>
<div className='bg-black h-25 overflow-y-scroll scrollbar rounded-2xl'>
  <ul className="text-white p-3">
    {favorites.map((c:string, index:number) => (
      <li className='m-1' key={index}>
        {index} {c}
         <button 
  className='bg-white text-black rounded-2xl px-2 active:scale-90 ml-10'
  onClick={() => {
     setCityChange(c);  
     getWeather(c)
  }}
>
  Search
</button>
  <button
        className='bg-red-600 text-white rounded-2xl  ml-4 px-2 active:scale-90'
        onClick={() => deleteFav(c)}
      >
        Delete
      </button>

      </li>
    ))}
  </ul>
</div>

   

        </div>
        </div>
  )
}

export default weatherApp
