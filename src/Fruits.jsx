//changing array elements in usestate

import React, { useState } from "react";
function Fruits(){
    const [fruit, setFruit] = useState(["apple", "banana", "cherry"]);
    function handleAddFruit() {
        const newFruit = document.getElementById('newFruit').value;
        document.getElementById('newFruit').value = '';
        setFruit(f=>[...f, newFruit]);
    }
    function handleRemoveFruit(index) {
        setFruit(fruit.filter((_, i) => i !== index));
    }
    return(
        <div>
            <ul>
                {fruit.map((f, index) => <li key={index} onClick={() => handleRemoveFruit(index)}>{f}</li>)}
            </ul>
            <input type="text" id="newFruit" placeholder="Add a fruit" />
            <button onClick={handleAddFruit}>Add Fruit</button>
        </div>
    )
}

export default Fruits;