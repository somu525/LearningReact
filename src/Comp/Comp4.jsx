import React,{useContext} from 'react';
import {UserContext} from './Comp1';
function Comp4(){

    const user = useContext(UserContext);
    return(
        <div className='p-5 rounded-lg bg-gray-400 border border-black'>
            <h1>Component 4</h1>
            <h2>{`User from Context: ${user}`}</h2>
        </div>
    );
}
export default Comp4;