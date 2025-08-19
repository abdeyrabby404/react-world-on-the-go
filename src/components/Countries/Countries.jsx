import React from 'react';
import { use } from 'react';

const Countries = ({CountriesPromise}) => {
    const countries = use(CountriesPromise);
    console.log(countries)

    console.log(countries);
    return (
        <div>
            <h1>Traveling countries</h1>
        </div>
    );
};

export default Countries;