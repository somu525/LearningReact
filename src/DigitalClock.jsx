import React,{useState,useEffect} from "react";
function DigitalClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => { 
        const timerId = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => {
            clearInterval(timerId);
        }
    },[]);

    function formatTime() {
        let hours = time.getHours();
        let minutes = time.getMinutes();
        let seconds = time.getSeconds();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${ampm}`;
    }
    function padZero(num) {
        return num < 10 ? `0${num}` : num;
    }

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-200 text-5xl">
            <span className="rounded-lg shadow-md bg-gray-50 p-5">{formatTime()}</span>
        </div>
    );

}
export default DigitalClock;