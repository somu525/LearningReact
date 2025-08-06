//usestate,updater function

import React, { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);
    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
   function inc(){
        setCount(c => c + 1);
        setCount(c => c + 1);
   }
   function dec(){
        setCount(c => c - 1);
        setCount(c => c - 1);
   }
   return(
        <div>
            <h1>Counter Component</h1>
            <p>Count: {count}</p>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
            <button onClick={inc}>Increment by 2</button>
            <button onClick={dec}>Decrement by 2</button>
        </div>
    );
}
export default Counter; 