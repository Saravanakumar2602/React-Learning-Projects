import { useState } from "react";
import "./Advice.css"

function Advice() {

    const [advice, setAdvice] = useState("Click the button to get the advice");
    const [count, setCount] = useState(0);

    async function handleAdvice(){
        const res = await fetch("https://api.adviceslip.com/advice");
        const data = await res.json();
        setAdvice(data.slip.advice);
        setCount(count + 1);

    }


    return ( <>

        <div className="container">
            <div className="box">
                <h1>Advice App</h1>
            </div>
            <h3>{advice}</h3>
            <button onClick={handleAdvice}>Generate Advice</button>
            <p>you have read <b>{count}</b> pieces of advice</p>
        </div>
    </> );
}

export default Advice;