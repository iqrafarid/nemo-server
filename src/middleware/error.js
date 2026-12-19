module.exports=(e,q,r,n)=>r.status(e.status||400).json({error:e.message||'Something went wrong'});
