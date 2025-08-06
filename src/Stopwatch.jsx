
import React,{useState,useEffect,useRef} from 'react';
function Stopwatch() {

    const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const IntervalIdRef= useRef(null);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
        IntervalIdRef.current = setInterval(() => {
            setElapsedTime(Date.now() - startTimeRef.current);
        },10);
    }
        return () => { 
            clearInterval(IntervalIdRef.current);
        }
  }, [isRunning]);

  function start() {
    setIsRunning(true);
    startTimeRef.current = Date.now() - elapsedTime;
  }
  function stop() {
    setIsRunning(false);
    }
    function reset() {
        setElapsedTime(0);
        setIsRunning(false);
    }
    function formatTime() {
       // let hours=Math.floor(elapsedTime/1000*60*60);
        let minutes=Math.floor(elapsedTime/(1000*60)%60);
        let seconds=Math.floor((elapsedTime/1000)%60);
        let milliseconds=Math.floor((elapsedTime%1000)/10);
       // hours=String(hours).padStart(2,0);
        minutes=String(minutes).padStart(2,0);
        seconds=String(seconds).padStart(2,0);
        milliseconds=String(milliseconds).padStart(2,0);
        return `${minutes}:${seconds}:${milliseconds}`;
    }

    return(
        <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6 gap-6 ">
            <div className='w-full max-w-md text-5xl text-bold text-center'>{formatTime()}</div>
            <div className='flex flex-row w-full max-w-md justify-between p-5'>
                <button className="px-3 py-1 rounded-md bg-green-400 hover:bg-green-500 text-white shadow-lg"onClick={start}>Start</button>
                <button className="px-3 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white shadow-lg"onClick={stop}>Stop</button>
                <button className="px-3 py-1 rounded-md bg-blue-500 hover:bg-blue-600 text-white shadow-lg"onClick={reset}>Reset</button>
            </div>
        </div>
    );
}
export default Stopwatch;
