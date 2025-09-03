import React, {useState, useEffect} from "react";
import axios from "axios";
import Card from "./cardList";

export default function CardApi(){
    const [data, setData] = useState([]);

    useEffect(()=>{
        const fetchApi = async ()=>{
            try{
                const response = await axios.get('https://xcountries-backend.azurewebsites.net/all');
                setData(response.data);
                console.log(response.data);
            } catch(err){
                console.error("Error fetching data:", err);
            }
        }

        fetchApi();
    },[])


    return(
        <div className="flex flex-wrap pl-20 mt-5 gap-4">
            {data.map((card, index)=>(
                <Card key={index} cards={card} />
            ))}
        </div>
    )
}