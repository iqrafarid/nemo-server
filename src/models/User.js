const {Schema,model}=require('mongoose');
module.exports=model('User',new Schema({email:{type:String,unique:true},hash:String,profile:{type:Object,default:{}},
 prefs:{type:Object,default:{reminders:true,alerts:true}}},{minimize:false,timestamps:true}));
