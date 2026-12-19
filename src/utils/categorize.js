const MAP={Groceries:/grocer|mart|supermarket|bigbasket|dmart|blinkit|zepto/i,Transport:/uber|ola|fuel|petrol|metro|irctc|rapido/i,Bills:/electric|water|gas|broadband|recharge|jio|airtel|bill/i,
Subscriptions:/netflix|spotify|prime|hotstar|youtube|subscription/i,Shopping:/amazon|flipkart|myntra|store/i,Entertainment:/movie|bookmyshow|game|pvr/i,Housing:/rent|emi|maintenance/i,
Healthcare:/pharma|hospital|clinic|medic/i,Food:/swiggy|zomato|restaurant|cafe/i};
module.exports=d=>Object.keys(MAP).find(k=>MAP[k].test(d))||'Other';
