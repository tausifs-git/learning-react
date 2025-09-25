import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css';

const Countries = ({ countriesPromise }) => {
    const [visitedCountries, setVisitedCountries] = useState([]);
    const [visitedFlags, setVisitedFlags] = useState([]);

    const handleCountryVisited = (country) => {
        // console.log('A country was visited', country);

        // Here, if we pushed the country to the visitedCountries array directly, React would not re-render the component because it wouldn't detect a change in state (the reference to the array remains the same).
        // visitedCountries.push(country); // This is incorrect in React
        const addedToVisited = [...visitedCountries, country];
        setVisitedCountries(addedToVisited);
    }

    // Another way to lift up the state
    const handleFlagAdded = (flag) => {
        console.log('A flag was added', flag);
        const addedToFlags = [...visitedFlags, flag];
        setVisitedFlags(addedToFlags);
    }

    

    const countriesData = use(countriesPromise); 
    const countries = countriesData.countries;
    
    return (
        <div>
            <h2>Countries: {countries.length}</h2>
            <h3>Countries Visited: {visitedCountries.length}</h3>
            <h3>Flags Visited: {visitedFlags.length}</h3>
            <ol>
                {
                    visitedCountries.map(country => <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>
            <div className='flags-container'>
                {
                    visitedFlags.map((flag, index) => <img key={index} src={flag} alt="Country Flag" />)
                }
            </div>
            <div className='countries'>
                {
                    countries.map(country => <Country 
                        key={country.cca3.cca3} 
                        country={country}
                        // Lifting the state up - passing the function as a prop to the child component
                        handleCountryVisited={handleCountryVisited}
                        handleFlagAdded={handleFlagAdded}
                        >
                    </Country>)
                }
            </div>
        </div>
    );
};

export default Countries;