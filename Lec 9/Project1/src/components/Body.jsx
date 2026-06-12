import { useEffect,useState } from "react";

function Body()
{
    let [count,setCount] = useState(0);
    let handleCLiclk = ()=>{
        setCount((prev) => prev+1);
    }
    useEffect(()=>console.log(count),[count])
    return <div>
        <p> This is body</p>
        <p> This is count : {count}</p>
        <button onClick={handleCLiclk}>Add</button>
    </div>
}
export default Body;