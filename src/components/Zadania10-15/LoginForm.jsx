import React, { use } from "react";
import { useState } from "react";

const LoginForm = () => {
  
    const [login, setLogin] = useState({email: "", password: ""});

    function handleLogin() {
        setLogin(useState.emaildocument.querySelector('input[placeholder="Wpisz email"]').value 
        + " , " + document.querySelector('input[placeholder="Wpisz haslo"]').value);
    }
    
    return (
        <>
    <input placeholder="Wpisz email"></input>
    <input placeholder="Wpisz haslo"></input>
    <button onClick = {() => handleLogin()}>Zaloguj</button>
    <h2>{login}</h2>
    </>
    );
}
export default LoginForm;