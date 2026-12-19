exports.reply=async(messages,data,pastTopics)=>{
 
 const model=process.env.GEMINI_MODEL||'gemini-3.5-flash-lite';
 const system=`You are Nemo, a warm, concise personal finance companion. Answer ONLY from this user's data. Never invent figures; if data is missing, say so and ask for it. Separate recorded actuals (income, expense, byCat, recent) from profile estimates (est, profile). Give clear numbers and one useful next step. Under 120 words. Past chat topics: ${pastTopics||'none'}.\nDATA: ${JSON.stringify(data)}`;
 const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,{
  method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({systemInstruction:{parts:[{text:system}]},
   contents:messages.slice(-20).map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:m.content}]}))})});
 const j=await res.json();
 if(!res.ok)throw Error(j.error?.message||'AI service error');
 const text=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');
 if(!text)throw Error('Nemo had no answer. Please try again.');
 return text};