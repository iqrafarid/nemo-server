const r=require('express').Router(),auth=require('../middleware/auth'),wrap=require('../utils/wrap');
const Tx=require('../models/Transaction'),Budget=require('../models/Budget'),Goal=require('../models/Goal');
r.use(auth);
const pos=(v,m)=>{if(!(+v>0))throw Error(m)};
const crud=(p,M,sort,check,key)=>{
 r.get(p,wrap(async(q,s)=>s.json(await M.find({user:q.uid}).sort(sort))));
 r.post(p,wrap(async(q,s)=>{check(q.body);
  if(key){const ex=await M.findOneAndUpdate({user:q.uid,[key]:q.body[key]},q.body,{new:true});if(ex)return s.json(ex)}
  s.json(await M.create({...q.body,user:q.uid}))}));
 r.put(p+'/:id',wrap(async(q,s)=>s.json(await M.findOneAndUpdate({_id:q.params.id,user:q.uid},q.body,{new:true}))));
 r.delete(p+'/:id',wrap(async(q,s)=>{await M.deleteOne({_id:q.params.id,user:q.uid});s.json({ok:1})}))};
crud('/transactions',Tx,{date:-1,_id:-1},b=>pos(b.amount,'Enter an amount greater than 0'));
crud('/budgets',Budget,{_id:-1},b=>{pos(b.limit,'Enter a limit greater than 0')},'category');
crud('/goals',Goal,{_id:-1},b=>{if(!b.name)throw Error('Give your goal a name');pos(b.target,'Enter a target greater than 0')});
r.post('/transactions/bulk',wrap(async(q,s)=>s.json(await Tx.insertMany(q.body.items.map(i=>({...i,user:q.uid,source:'statement'}))))));
module.exports=r;