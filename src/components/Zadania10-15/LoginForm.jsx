import React, { use } from "react";
import { useState } from "react";

const LoginForm = () => {
  
    const [login, setLogin] = useState({email: "", password: ""});

    const handleChange = (field, value) => { 
        setLogin({ 
            ...login, 
            [field]: value 
        }); 
    }; 

    function handleLogin() {
        handleChange("email", document.querySelector("input[placeholder='Wpisz email']").value);
        handleChange("password", document.querySelector("input[placeholder='Wpisz haslo']").value);
    }
    
    return (
    <>
        <input id="1" placeholder="Wpisz email"></input>
        <input id="2" placeholder="Wpisz haslo"></input>
        <button onClick = {() => handleLogin()}>Zaloguj</button>
        <h2>{login.email}</h2>
        <h2>{login.password}</h2>
    </>
    );
}
export default LoginForm;