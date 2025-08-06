
import React ,{ useEffect ,useRef} from 'react';
function UseRefer() {
 const inputRef1=useRef(null);
 const inputRef2=useRef(null);
 const inputRef3=useRef(null);


 useEffect(() => {
    console.log("Component rendered")
     
 });
 function handleClick1() {
    inputRef1.current.focus();
    inputRef1.current.style.backgroundColor="yellow";
    inputRef2.current.style.backgroundColor="";     
    inputRef3.current.style.backgroundColor="";             
 }
 function handleClick2() {
    inputRef2.current.focus();
    inputRef1.current.style.backgroundColor="";
    inputRef2.current.style.backgroundColor="yellow";     
    inputRef3.current.style.backgroundColor="";             
 }
 function handleClick3() {
    inputRef3.current.focus();
    inputRef1.current.style.backgroundColor="";
    inputRef2.current.style.backgroundColor="";     
    inputRef3.current.style.backgroundColor="yellow";             
 }
 return (
    <div className='w-full h-screen flex flex-row items-center justify-center gap-5 border border-black'>
        <div className='p-5 border border-black space-x-2 '><button className="p-2 bg-green-300 rounded-md"onClick={handleClick1} >Click Me</button>
        <input className="border border-dark rounded-sm"ref={inputRef1}/></div>
        <div className='p-5 border border-black space-x-2 '><button className="p-2 bg-green-300 rounded-md"onClick={handleClick2}>Click Me</button>
        <input className="border border-dark rounded-sm"ref={inputRef2}/></div>
        <div className='p-5 border border-black space-x-2 '><button className="p-2 bg-green-300 rounded-md"onClick={handleClick3}>Click Me</button>
        <input className="border border-dark rounded-sm"ref={inputRef3}/></div>
    </div>
 );
}
export default UseRefer;