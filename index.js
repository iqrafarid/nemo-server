
const dns=require('dns');
dns.setServers(['8.8.8.8','1.1.1.1']);
require('dotenv').config();
const express=require('express'),cors=require('cors');
const connect=require('./src/config/db'),errorHandler=require('./src/middleware/error');
const app=express();app.use(cors(),express.json({limit:'5mb'}));
app.get('/health',(q,r)=>r.json({ok:true}));
app.use('/auth',require('./src/routes/auth'));
['profile','data','summary','statement','chat'].forEach(n=>app.use('/',require('./src/routes/'+n)));
app.use(errorHandler);
connect().then(()=>app.listen(process.env.PORT||4000,()=>console.log('Nemo API running')));
