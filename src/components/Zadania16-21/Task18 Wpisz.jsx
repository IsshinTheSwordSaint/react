import React from "react";
import { useState} from "react";

const Input = () => {
    const [text, setText] = useState('Wpisz coś w pole powyżej');

    const handleChange = (e) => {
        setText(e.target.value);
    }
    return (
        <>
            <input type="text" onChange={handleChange}/>
            <p>{text}</p>
        </>
    );
}
export default Input;