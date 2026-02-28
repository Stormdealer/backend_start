require('dotenv').config()

const express =require('express');
const app=express();
const port=process.env.PORT;
app.get('/',(req,res)=>{
    res.send('Hello world')
})

app.get('/twitter',(req,res)=>{
    res.send('Mohitdotcom')
});
app.get('/login',(req,res)=>{
    res.send('<h1> please login at chai aur code</h1>');
});
app.listen(port,()=>{
    console.log(`example app listening on port${port}`);
});