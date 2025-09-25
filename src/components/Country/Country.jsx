import React, { useState } from 'react';
import './Country.css';

const Country = ({ country, handleCountryVisited, handleFlagAdded }) => {
    const [visited, setVisited] = useState(false);

    const handleVisit = () => {
        // Toggle visited state

        // Method 1: Using if else
        // if (visited) {
        //     setVisited(false);
        // } else {
        //     setVisited(true);
        // }

        // Method 2: Using ternary operator
        // visited ? setVisited(false) : setVisited(true);
        // or,
        // setVisited(visited ? false : true);

        // Method 3: Using NOT operator
        setVisited(!visited);
        handleCountryVisited(country);
    }

    return (
        <div className={`country ${visited && 'visited'}`}>
            <div className='flag'>
                <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            </div>
            <div className='info'>
                <h3>Country Name: <span className='country-name'>{country.name.common}</span></h3>
                <h4>Population: <span className='country-info'>{country.population.population}</span></h4>
                <h4>Area: <span className='country-info'>{country.area.area}</span></h4>
                <p>
                    {
                        country.area.area > 1000000 ? 
                            <span className='big-country'>This is a large country.</span> : 
                            <span className='small-country'>This is a small country.</span>
                    }
                </p>
                {/* Lift up the states from children to parent */}
                <button onClick={handleVisit}>{
                    visited ? 'Visited' : 'Visit'
                }</button>
                <button onClick={() => {handleFlagAdded(country?.flags?.flags?.png)}}>Add Flag</button>
            </div>
        </div>
    );
};

export default Country;