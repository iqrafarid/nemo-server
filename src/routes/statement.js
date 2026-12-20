const r=require('express').Router(),multer=require('multer'),auth=require('../middleware/auth'),wrap=require('../utils/wrap'),{parse}=require('../utils/statementParser');
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:10e6}});
r.post('/statement',auth,upload.single('file'),wrap(async(q,s)=>{if(!q.file||q.file.mimetype!='application/pdf')throw Error('Please upload a PDF file');s.json(await parse(q.file.buffer))}));
r.post('/statement/base64',auth,wrap(async(q,s)=>{const b=Buffer.from(q.body.data||'','base64');if(b.length<100)throw Error('The file was empty. Please pick the PDF again.');s.json(await parse(b))}));
module.exports=r;
