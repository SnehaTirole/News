
import { useEffect, useState } from "react";
import Card from "./Card"
import FootComp from "../footComp";
import App from "../App";

export default function NewsApp(){
    const API_KEY="9a54554ca782472f87fbf222ae1651ac";
    
    const [search,setSearch]=useState("india");
    const [newsData,setNewsData]=useState(null);

    const getData=async()=>{
        const response=await fetch(`https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`);
        //data is not in json convert it into json
        const jsonData=await response.json();
        console.log(jsonData.articles);
        setNewsData(jsonData.articles);
    }

    //run after every render
    useEffect(()=>{
        getData()
    },[])

    
    const handleInput=(e)=>{
        // console.log(e.target.value);
        setSearch(e.target.value);


    }

    const userInput=(e)=>{
        setSearch(e.target.value);
    }
    return(
        <div>
            <nav>
                <div>
                    <h1 className="heading">NewsNest</h1>
                </div>

                {/* <ul>
                    <a href="">All News</a> &nbsp;
                    <a href="">Trending</a>
                </ul> */}
                <div className="searchBar">
                    <input type="text" placeholder="Search News" value={search} onChange={handleInput} />
                    <button className="searchBtn" onClick={getData}>search</button>
                </div>

            </nav>
            <div>
                <p className="Headline"><span className="typewriter">Delivering Timely and Relevant News Updates.</span></p>
            </div>
            <div className="categoryBtn">
                <button onClick={userInput} value='sports'>Sports</button>
                <button onClick={userInput} value='politics'>Politics</button>
                <button onClick={userInput} value='entertainment'>Entertainment</button>
                <button onClick={userInput} value='Health'>Health</button>
                <button onClick={userInput} value='Eduction'>Education</button>
            </div>

            {/* cards display */}
            <div>
                {newsData && <Card data={newsData}/>}
            </div>
            
            <FootComp></FootComp>
            
        </div>
    )
}

