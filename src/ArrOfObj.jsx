
import React,{ useState } from 'react';
function ArrOfObj(){
    const [cars, setCars] = useState([]);
    const[carYear, setCarYear] = useState(new Date().getFullYear());
    const[carBrand, setCarBrand] = useState('');
    const[carModel, setCarModel] = useState('');
    function handleAddCar() {
        const newCar ={
            year: carYear,
            brand: carBrand,
            model: carModel
        };
        setCars(c=>[...c,newCar]);

        setCarYear(new Date().getFullYear());
        setCarBrand('');
        setCarModel('');
    }
    function handleRemoveCar(index) {
        setCars(c=>c.filter((_,i) => i !== index));
    }
    function handleYearChange(event) {
        setCarYear(event.target.value);
    }
    function handleBrandChange(event) {
        setCarBrand(event.target.value);
    }
    function handleModelChange(event) {
        setCarModel(event.target.value);
    }
    return(
        <div>
            <h1>Car List</h1>
            <ul>
                    {cars.map((car,index)=>
                    <li key='{index}' onClick={()=>handleRemoveCar(index)} >
                        {car.year} {car.brand} {car.model}
                    </li>)}
                
            </ul>

            <input type='number' value={carYear} onChange={handleYearChange} placeholder='Enter car year' /><br/>   
            <input type='text' value={carBrand} onChange={handleBrandChange} placeholder='Enter car brand' /><br/>
            <input type='text' value={carModel} onChange={handleModelChange} placeholder='Enter car model' />
            <button onClick={handleAddCar}>Add Car</button>
        </div>
    )
}
export default ArrOfObj;