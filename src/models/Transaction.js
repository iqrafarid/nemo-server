const {Schema,model}=require('mongoose');
module.exports=model('Transaction',new Schema({user:{type:Schema.Types.ObjectId,index:true},type:{type:String,enum:['income','expense']},amount:Number,
 category:String,description:String,frequency:{type:String,default:'once'},date:{type:Date,default:Date.now},source:{type:String,default:'manual'}}));
