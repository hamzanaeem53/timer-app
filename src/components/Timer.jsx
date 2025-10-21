import { useState, useRef, useEffect } from "react";
import TimerDisplay from "./TimerDisplay";
import TimerControls from "./TimerControls";

const Timer = () => {
    const timeRef = useRef(null);

    const [time, setTime] = useState(() => {
        return Number(localStorage.getItem('time') || 0);
    });
    useEffect(() => {
        localStorage.setItem('time', time);
    }, [time]);
    const [isRunning, setIsRunning] = useState(false);

    const toggleTimer = () => {
        if (isRunning) {
            clearInterval(timeRef.current);
            timeRef.current = null;
        }
        else {
            timeRef.current = setInterval(() => {
                setTime(prevTime => prevTime + 1);
            }, 1000);
        }
        setIsRunning(!isRunning);
    };
    const resetTimer = () => {
        clearInterval(timeRef.current);
        setTime(0);
        setIsRunning(false);
        timeRef.current = null;
        localStorage.removeItem('time');
    };

    return (
        <>
            <TimerDisplay time={time} />
            <TimerControls isRunning={isRunning} onToggle={toggleTimer} onReset={resetTimer} />
        </>
    );
}

export default Timer;