require('dotenv').config()

const express = require('express')
const app = express()
const port = 3000
app.get('/',(req , res)=>{
 res.send("hello world")
})

app.get('/youtube',(req , res)=>{
 res.send("Backend with Sahil")
})


app.listen(process.env.PORT,()=>{
console.log(`app listing on port ${port}`);

})