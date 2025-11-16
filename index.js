import express from "express";
import axios from "axios";
import mongoose from "mongoose"
import cors from "cors";
import datas from "./Model/Chat.js"
import dotenv from "dotenv";
 import OpenAI from "openai";
dotenv.config();

let app = express();

app.use(express.json());
app.use(cors());









// 367d2db04477447e874d96d226e888b6



const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY  
});

async function getChatCompletion(prompt) {
  const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });

console.log(response.choices[0].message.content);
console.log('endddddddddddddddddd');

  return response.choices[0].message.content;
}



app.get("/Get",async(req,res)=>{
let a=await datas.find()
res.json({message:"DATA get",data:a})
})



app.post("/send", async(req,res)=>{
try {
    const {message,date} = req.body;
    console.log("message");
    console.log(message);
    console.log("date");
    
    console.log(date);
    
    
    const response1 = await getChatCompletion(message);
     res.json({ user:message,AI:response1 });
    let Com=await datas.find({date:date}) 
      console.log("coooo");
    
    console.log(Com);
    // console.log(date);
    
   
    if (Com.length==0) {
      let Com1=new datas({date:date,items:[{ user:message,AI:response1 }] })
      await Com1.save()
      console.log("Coms");
      

      console.log(Com1);
      
      
    }else{
    let s=await datas.findByIdAndUpdate(
   Com[0]._id,
  { $push: { items:{ user:message,AI:response1 } } }
);

console.log("s");
console.log(s);


    }
   
    
   
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
})




// app.post("/date", async (req,res)=>{

//   let{id}=req.body;
//   console.log(id);
  
//   let date=await datas.find({_id:id})
//   console.log("date");
  

//   res.json({message:"by date",data:date})
//   console.log(date);
  
// })


// app.listen(1500, () => {
//   console.log("server runing");
// });
let port = 1500;
let Url = "mongodb://localhost:27017/Chatgpt";







mongoose
  .connect(Url)
  .then(() => {
    console.log("connected");
    app.listen(port, () => {
      console.log(`port number ${port}`);
    });
  })
  .catch((error) => {});
