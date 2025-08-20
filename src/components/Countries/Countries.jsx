import React from 'react';
import { use } from 'react';
import Country from './Country/Country';
import './Countries.css'

const Countries = ({countriesPromise}) => {
    const countries = use(countriesPromise);
    // console.log(countries)


    return (
        <div>
            <h1>Traveling countries: {countries.length}</h1>
            <div className='Country-style'>
                {
                countries.map(country => <Country key={country.ccn3} country={country} keys></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;