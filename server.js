const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.ELEVENLABS_API_KEY;
const ADAM_VOICE_ID = 'pNInz6obpgDQGcFmaJgB'; // commonly reported legacy Adam voice ID
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.txt':'text/plain'};
const server = http.createServer(async (req,res) => {
  if (req.method === 'POST' && req.url === '/api/tts') {
    if (!API_KEY) { res.writeHead(503, {'Content-Type':'application/json'}); return res.end(JSON.stringify({error:'ElevenLabs API key is not configured on the server.'})); }
    let body=''; req.on('data', c => { body += c; if(body.length > 100000) req.destroy(); });
    req.on('end', async () => {
      try {
        const data=JSON.parse(body); const text=String(data.text||'').trim();
        if(!text || text.length>10000){res.writeHead(400,{'Content-Type':'application/json'});return res.end(JSON.stringify({error:'Enter text up to 10,000 characters.'}));}
        const upstream=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${ADAM_VOICE_ID}`,{
          method:'POST',headers:{'xi-api-key':API_KEY,'Content-Type':'application/json','Accept':'audio/mpeg'},
          body:JSON.stringify({text,model_id:'eleven_multilingual_v2',voice_settings:{stability:0.5,similarity_boost:0.75}})
        });
        if(!upstream.ok){const detail=await upstream.text();res.writeHead(upstream.status,{'Content-Type':'application/json'});return res.end(JSON.stringify({error:`ElevenLabs error (${upstream.status}): ${detail.slice(0,700)}`}));}
        const audio=Buffer.from(await upstream.arrayBuffer());res.writeHead(200,{'Content-Type':'audio/mpeg','Content-Length':audio.length,'Cache-Control':'no-store'});res.end(audio);
      } catch(e){res.writeHead(500,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Server error: '+e.message}));}
    }); return;
  }
  let requested = req.url === '/' ? '/index.html' : decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(__dirname, requested.replace(/^\/+/,''));
  if(!file.startsWith(__dirname)){res.writeHead(403);return res.end('Forbidden');}
  fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(data);});
});
server.listen(PORT,()=>console.log(`Voxora AI running at http://localhost:${PORT}`));
