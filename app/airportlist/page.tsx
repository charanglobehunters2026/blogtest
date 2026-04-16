"use client";

import { useState, useEffect } from "react";

async function getAirportData() {
  const resp = await fetch("http://localhost:3000/api/airportlist");
  return (await resp.json()).Airports;
}

export default function GetAirport()
{
    const [airport, setAirport] = useState("");
    const [air, setAir] = useState<any[]>([]);
    useEffect(() => {
    async function fetchData() {
      const data = await getAirportData();
      setAir(data);
    }

    fetchData();
  }, []);

   const filtered = air.filter((item: any) =>
            item.ID.toLowerCase().includes(airport.toLowerCase())
            );
    
 return(
    <div>
<input
        value={airport}
        onChange={(e) => setAirport(e.target.value)}
        placeholder="Enter Airport"
      />
      {airport && filtered.length > 0 && (
          <div style={{ border: "1px solid #ccc", marginTop: "5px" }}>
       {filtered.map((item) => (
        <div key={item.ID}>
          <p>{item.Nam}</p>
        </div>
      ))}
      </div>
      )}
      
      </div>
 );

}