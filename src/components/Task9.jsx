import React from "react";
import { useState } from "react";

const PasswordToggle = () => {

 const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    return (
        <div>
            <input

                type={isPasswordVisible ? "text" : "password"}
                placeholder="Wpisz hasło"
            />
            <button onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
                {isPasswordVisible ? "Ukryj hasło" : "Pokaż hasło"}
            </button>
        </div>
    );
}
export default PasswordToggle;