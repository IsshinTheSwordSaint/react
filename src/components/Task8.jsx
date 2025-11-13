import React from "react";
import { useState } from "react";

const ModalStyle = {
  position: "fixed",
  top: "50%",
    left: "50%",    
    transform: "translate(-50%, -50%)",
    backgroundColor: "#fff",
    padding: "20px",
    boxShadow: "0 5px 15px rgba(0,0,0,.5)",
    zIndex: 1000,
};
const OverlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,.7)",
    zIndex: 1000,
};

const Task8 = () => {
  const [isOpen, setIsOpen] = useState(false);
    return (
        <div>
            <button onClick={() => setIsOpen(true)}>Otwórz modal</button>
            {isOpen && (
                <>  
                    <div style={OverlayStyle} onClick={() => setIsOpen(false)}></div>
                    <div style={ModalStyle}>
                        <h2>To jest modal</h2>
                        <p>Treść modala</p>
                        <button onClick={() => setIsOpen(false)}>Zamknij</button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Task8;
