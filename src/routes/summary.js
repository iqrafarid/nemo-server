const r=require('express').Router(),auth=require('../middleware/auth'),wrap=require('../utils/wrap'),summary=require('../utils/summary');
r.get('/summary',auth,wrap(async(q,s)=>s.json(await summary(q.uid))));module.exports=r;
