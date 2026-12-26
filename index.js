const http = require('http');
const bedrock = require('bedrock-protocol');
http.createServer((req,res)=>res.end('Bot Online')).listen(process.env.PORT || 3000);
function start(){
  console.log('Connecting...');
  const client = bedrock.createClient({
    host: '138.201.48.55',
    port: 25802,
    username: 'AFK_Bot',
    version: '1.26.40',
    offline: true
  });
  client.on('spawn', () => {
  console.log('Bot keri!');
  setInterval(() => {
    client.queue('animate', {
      action_id: 'swing_arm',
      runtime_entity_id: client.entityId
    });
  }, 15000);
});
  client.on('disconnect', (p) => { console.log('Disconnected', p); setTimeout(start, 10000); });
  client.on('error', (e) => { console.log('Error', e.message); setTimeout(start, 10000); });
}
start();
