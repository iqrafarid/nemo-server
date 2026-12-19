const {Schema,model}=require('mongoose');
module.exports=model('Chat',new Schema({user:{type:Schema.Types.ObjectId,index:true},title:String,messages:[{role:String,content:String}]},{timestamps:true}));
