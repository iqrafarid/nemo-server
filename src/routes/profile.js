const r=require('express').Router(),auth=require('../middleware/auth'),wrap=require('../utils/wrap');
const User=require('../models/User'),models=['Transaction','Budget','Goal','Chat'].map(n=>require('../models/'+n));
r.use(auth);
const merge=field=>wrap(async(q,s)=>{const u=await User.findById(q.uid);u[field]={...u[field],...q.body};u.markModified(field);await u.save();s.json(u[field])});
r.put('/profile',merge('profile'));r.put('/prefs',merge('prefs'));
r.delete('/account',wrap(async(q,s)=>{await Promise.all(models.map(M=>M.deleteMany({user:q.uid})));await User.deleteOne({_id:q.uid});s.json({ok:1})}));
module.exports=r;
