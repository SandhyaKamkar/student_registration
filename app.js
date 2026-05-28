const express=require('express')
const app =express()

app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
app.use(express.static('public'))


app.get('/',(req,res)=>{
    res.render('home')
})

app.post('/register',(req,res)=>{
    const{name,email,course}=req.body
        res.render('result',{name,email,course})
})

const HOST='127.0.0.1';
const PORT=3000;

app.listen(PORT,HOST,()=>{
    console.log(`sever is up http://${HOST}:${PORT}`)
})


