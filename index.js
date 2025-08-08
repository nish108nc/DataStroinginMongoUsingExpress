const express=require('express')
const mongoose=require('mongoose')
const User=require('./model/User')
const app=express()

//connecting to mongodb
mongoose.connect('mongodb://127.0.0.1:27017/RegistrationDb')
.then(()=>
  console.log('Connected to MongoDb..')
  
)

//middleware
app.set('view engine','ejs')
app.use(express.urlencoded({extended:false}))

//Server
app.listen(5000,()=>{
  console.log('Server is running on port number 5000');
  
})
//Routing
app.get('/register',(req,res)=>{
  res.render('register')
})

app.post('/register',async(req,res)=>{
  try{
    const {name,email,password}=req.body
   const user= new User({name,email,password})
   await user.save()
   res.send('User registred successfully..')
  }
  catch(err){
   console.error('Registration Error',err)
}
});
