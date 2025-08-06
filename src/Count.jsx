import React, { useState,useEffect } from 'react';
function Count() {
    const [count, setCount] = useState(0);
    const [color, setColor] = useState("red");

    useEffect(() => {
        document.title =`Count: ${count} ${color}`;}, [count, color]);

    function add(){
        setCount(c => c + 1);
    }
    function subtract(){
        setCount(c => c - 1);
    }
    function changeColor(){
        setColor(c => c === 'red' ? 'green' : 'red');
    }
    return(
    <>
    <p style={{color}}>Count:{count}</p>
    <button onClick={add}>Add</button>
    <button onClick={subtract}>Subtract</button>
    <button onClick={changeColor}>Change Color</button>
    </>
    );
}
export default Count;