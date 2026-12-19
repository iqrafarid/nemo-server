const r=require('express').Router(),bcrypt=require('bcryptjs'),jwt=require('jsonwebtoken'),User=require('../models/User'),wrap=require('../utils/wrap');
const out=u=>({token:jwt.sign({id:u._id},process.env.JWT_SECRET,{expiresIn:'60d'}),profile:u.profile,prefs:u.prefs});
r.post('/signup',wrap(async(q,s)=>{const{email,password}=q.body;if(!email||!password||password.length<6)throw Error('Valid email and 6+ character password required');
 if(await User.findOne({email:email.toLowerCase()}))throw Error('An account with this email already exists');
 s.json(out(await User.create({email:email.toLowerCase(),hash:await bcrypt.hash(password,10)})))}));
r.post('/login',wrap(async(q,s)=>{const u=await User.findOne({email:(q.body.email||'').toLowerCase()});
 if(!u||!(await bcrypt.compare(q.body.password||'',u.hash)))throw Error('Wrong email or password');s.json(out(u))}));
module.exports=r;
