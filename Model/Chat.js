import mongoose from "mongoose"


let chat1=new mongoose.Schema({
    date:{
        type:String,
        require:true
    },
    items: [{
    
    user: {
      type: String,
      required: true
    },
 
    AI: {
      type: String,
    required: true
    }
  }]
})

export default mongoose.model("datas",chat1)