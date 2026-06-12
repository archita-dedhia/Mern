import { useState } from 'react';
import axios from 'axios';
import './Fact.css'; 

function Fact() {
  const [number, setNumber] = useState('');
  const [message, setMessage] = useState('');

  let handleClick = () => {
    let obj ={number}
    axios.post("http://localhost:9000/fact",obj)
    .then((response)=>
    {
        setMessage(response.data);
    })
    .catch((err)=>alert(err))
    .finally(()=>setNumber(""));

    }

  return (
    <div className="container">
      <h2 className="heading">Factorial Calculator</h2>
      <input
        type="number"
        placeholder="Enter a non-negative integer"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        className="input"
      />
      <br />
      <button onClick={handleClick} className="button">
        Calculate
      </button>
      {message && <p className="result">{message}</p>}
    </div>
  );
}

export default Fact;
