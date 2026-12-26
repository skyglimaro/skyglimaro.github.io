const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const dataFile=path.join(__dirname,'leaderboard.json');
let scores={};try{scores=JSON.parse(fs.readFileSync(dataFile,'utf8'))}catch{}
const sessions=new Map();
function ranking(){return Object.values(scores).sort((a,b)=>b.distance-a.distance).slice(0,100)}
function reply(res,code,body,type='application/json'){res.writeHead(code,{'Content-Type':type,'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type'});res.end(type==='application/json'?JSON.stringify(body):body)}
http.createServer((req,res)=>{
 let url=new URL(req.url,'http://localhost');
 if(req.method==='OPTIONS')return reply(res,204,{});
 if(req.method==='GET'&&url.pathname==='/')return reply(res,200,fs.readFileSync(path.join(__dirname,'index.html')),'text/html; charset=utf-8');
 if(req.method==='GET'&&url.pathname==='/leaderboard')return reply(res,200,{leaderboard:ranking()});
 if(req.method==='POST'&&url.pathname==='/session'){
  let body='';req.on('data',c=>{body+=c;if(body.length>4096)req.destroy()});
  req.on('end',()=>{try{
   let d=JSON.parse(body),id=String(d.id||'').slice(0,80),name=String(d.name||'').trim().slice(0,20);
   if(!/^[a-zA-Z0-9-]{8,80}$/.test(id)||!name)return reply(res,400,{error:'Name erforderlich'});
   let distance=Math.max(0,Math.min(10000000,Math.floor(Number(d.distance)||0)));
   let now=Date.now();sessions.set(id,{name,playing:d.playing===true,x:Number(d.x)||0,s:Number(d.s)||0,y:Number(d.y)||0,seen:now});
   if(d.playing&&distance>(scores[id]?.distance||0)){scores[id]={name,distance};fs.writeFileSync(dataFile,JSON.stringify(scores))}
   for(let [k,v] of sessions)if(now-v.seen>15000)sessions.delete(k);
   let players=[...sessions].filter(([k])=>k!==id).map(([,v])=>v);
   reply(res,200,{players,leaderboard:ranking()});
  }catch{reply(res,400,{error:'Ungültige Anfrage'})}});
  return;
 }
 reply(res,404,{error:'Nicht gefunden'});
}).listen(process.env.PORT||3000,()=>console.log('Skyglimaro läuft auf Port '+(process.env.PORT||3000)));
