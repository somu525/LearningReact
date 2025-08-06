import React,{useState,createContext} from 'react';
import Comp2 from './Comp2';
// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext();
function Comp1() {

    const [user] = useState("John Doe");
    return (
        <div className='p-5 rounded-lg bg-gray-100 border border-black'>
            <h1>Component 1</h1>
            <h2>{`Hello ${user}`}</h2>
            <UserContext.Provider value={user}>
            <Comp2 user={user}/>
            </UserContext.Provider>
        </div>
    );
}
export default Comp1;