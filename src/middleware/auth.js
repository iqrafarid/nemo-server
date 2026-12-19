const jwt=require('jsonwebtoken');
module.exports=(q,r,n)=>{try{q.uid=jwt.verify((q.headers.authorization||'').slice(7),process.env.JWT_SECRET).id;n()}catch{r.status(401).json({error:'Please log in again'})}};
