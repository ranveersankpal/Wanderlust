const express = require("express");
const app = express();
const session = require("express-session");


app.use(
    session({
        secret : "mysupersecretstring",
        resave : false,
        saveUninitialized : true
    })
);

app.get("/register", (req, res)=>{
    let {name = "anonymous"} = req.query;
    req.session.name = name;
    res.redirect("/hello")
});

app.get("/hello", (req, res)=>{
    res.send(`hello ${req.session.name}`);
});
for(let i =0; i<8;i++){
        console.log(4);
}

// app.get("/reqcount", (req, res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count = 1;
//     }
//     res.send(`you sent request ${req.session.count} times`);
// });

app.get("/test", (req, res)=>{
    res.send("test successful");
});

app.get("/", (req, res)=>{
    res.send("working");
});

app.listen(3000, ()=>{
    console.log("server is listening on port 3000");
});

app.get("/view", ()=>{
    console.log("this is a system generated message");
});
