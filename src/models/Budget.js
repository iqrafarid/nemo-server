const {Schema,model}=require('mongoose');
module.exports=model('Budget',new Schema({user:{type:Schema.Types.ObjectId,index:true},category:String,limit:Number}));
