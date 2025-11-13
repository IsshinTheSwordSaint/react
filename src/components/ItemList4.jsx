import React from "react"
import { useState } from "react";

const Counter = () => {  

    const [count, setCount] = useState(0);
    return (
        <div>
            <p> Liczba kliknięć: {count} </p>
            <button onClick={() => setCount(count + 1)}>Kliknij mnie</button>
        </div>
    );
};

export default Counter;