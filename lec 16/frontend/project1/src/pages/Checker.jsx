import { useState } from "react";
import axios from "axios";
import "./Checker.css";

function Checker() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  let handleclick =()=>
  {
    axios.get("http://localhost:9000/ping")
    .then((response)=>{
        setResult(response.data);
    })
    .catch((err)=>alert(err));
  }

  return (
    <div className="container">
      <input
        type="number"
        placeholder="Enter a number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        className="input"
      />
      <button onClick={handleclick} className="button">Check</button>
      {result && <p className="result">Result: {result}</p>}
    </div>
  );
}

export default Checker;