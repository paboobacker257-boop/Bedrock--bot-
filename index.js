const bedrock = require('bedrock-protocol');
const http = require('http');
http.createServer((req,res)=>res.end('Bot online')).listen(process.env.PORT||3000);
function start(){
 const client = bedrock.createClient({host:'138.201.48.55',port:25802,username:'AFK_Bot',offline:true});
 client.on('spawn',()=>console.log('Bot joined!'));
 client.on('disconnect',p=>{console.log('Disconnected',p);setTimeout(start,10000);});
 client.on('error',e=>{console.log(e);setTimeout(start,10000);});
}
start();
