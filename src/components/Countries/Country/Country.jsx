import React, { useState } from 'react';
import './Country.css'

const Country = ({country}) => {
    // console.log(country.flags)
     
    const border ={
        border: '2px solid black'
    }

    const [visited, setVisited] = useState(false);
    
    const handleVisited = () => {
        // console.log("clickk visited")
        setVisited(true);  
    }
    return (
        <div className={`country-style ${visited && 'country-visited'}`}>
            <h3>Name: {country.name.common}</h3>
            <p><img src={country.flags.png} alt="" /></p>
            <p>Independent: {country.independent === true ? "Free" : "Not Free" }</p>
            <button onClick={handleVisited}> {
            visited ? 'visited' : 'not visited'
            } </button>
        </div>
    );
};

export default Country;