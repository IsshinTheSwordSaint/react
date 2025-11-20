import React from "react";
import { useState} from "react";
const Timer = () => {
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const Time = () => {
                const seconds = setInterval(() => {
                setSeconds(seconds => seconds + 1);
            }, 1000);
            setIsActive(seconds);
        
    }

    const toggle = () => {
        isActive ? setIsActive(false) : setIsActive(true);
        if (!isActive) {
            Time();
        } else {
            clearInterval(isActive);
        }
    }

    return  (
        <>
            <h1>{seconds}</h1>
            <button onClick={toggle}>{isActive ? 'Stop' : 'Start'}</button>

        </>
    );
}
export default Timer;
