import React from "react";
import { useState } from "react";

const DoubleClickTask = () => {
    return (
        <div>
            <button 
             onClick={()=> console.log("Klikniecie!")}
                onDoubleClick={()=> console.log("Podwojne klikniecie!") }>Kliknij mnie</button>
        </div>
    );
}
export default DoubleClickTask;