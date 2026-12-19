const {Schema,model}=require('mongoose');
module.exports=model('Goal',new Schema({user:{type:Schema.Types.ObjectId,index:true},name:String,target:Number,saved:{type:Number,default:0}}));
