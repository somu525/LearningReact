//updating obj in state
import React, { useState } from "react";
function Car() {
    const [car, setCar] = useState({
        brand: 'Toyota',
        model: 'Corolla',
        year: 2020
    });
    function handleBrandChange(event) {
        setCar(c =>({...c, brand: event.target.value}));
    }
    function handleModelChange(event) {
        setCar(c =>({...c, model: event.target.value}));
    }   
    function handleYearChange(event) {
        setCar(c =>({...c, year: event.target.value}));
    }
    return(
        <div>
            <p>Your favourite car is:{car.year} {car.brand} {car.model}</p>
            <input value={car.brand} onChange={handleBrandChange} placeholder="Enter car brand" />
            <input value={car.model} onChange={handleModelChange} placeholder="Enter car model" />
            <input type="number" value={car.year} onChange={handleYearChange} placeholder="Enter car year" />
        </div>
    )
}
export default Car;