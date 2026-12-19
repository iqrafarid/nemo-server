const pdf=require('pdf-parse'),categorize=require('./categorize');
const RE=/(\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{2,4})\s+(.+?)\s+(-?[\d,]+\.\d{2})\s*(CR|DR|Cr|Dr)?/;
exports.parse=async buf=>{let text;try{text=(await pdf(buf)).text}catch{throw Error('This PDF could not be read. It may be password-protected or corrupted.')}
 const items=[];for(const l of text.split('\n')){const m=l.match(RE);if(!m)continue;const[,d,desc,a,cd]=m;const[x,y,z]=d.split(/[\/\-.]/);
  const date=new Date(+(z.length==2?'20'+z:z),+y-1,+x);if(isNaN(date))continue;
  const income=(cd&&/cr/i.test(cd))||(!cd&&/salary|credit|refund|interest|deposit/i.test(desc));
  items.push({date,description:desc.trim().slice(0,80),amount:Math.abs(parseFloat(a.replace(/,/g,''))),type:income?'income':'expense',category:income?'Income':categorize(desc)})}
 if(!items.length)throw Error('No transactions found. Text-based PDF statements work best; scanned ones are not supported yet.');
 const sum=t=>items.filter(i=>i.type==t).reduce((s,i)=>s+i.amount,0);return{items,summary:{count:items.length,income:sum('income'),expense:sum('expense')}}};
