let express = require("express");
let cors = require("cors");

let app =express();
app.use(cors());
app.use(express.json());

app.get("/ping",(req,res)=>{
    res.send("i am alive");
});

app.post("/fact",(req,res)=>{
    let n1 = parseInt(req.body.number);
    let ans = 1;
    for(let i =1; i<=n1 ; i++)
    {
        ans = ans * i;
    }
    res.send(ans);
});

app.listen(9000,()=>console.log("i am listening"));