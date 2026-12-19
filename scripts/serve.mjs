import http from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
const root=resolve(process.argv[2]||'public');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.svg':'image/svg+xml'};
http.createServer((req,res)=>{
  try {
    const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
    if(path!==root&&!path.startsWith(root+sep)) throw Error();
    const file=statSync(path).isDirectory()?resolve(path,'index.html'):path;
    if(!statSync(file).isFile()) throw Error();
    res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});
    createReadStream(file).pipe(res);
  }catch{res.writeHead(404);res.end('Not found');}
}).listen(Number(process.env.PORT)||5173,'0.0.0.0',()=>console.log('http://localhost:'+(process.env.PORT||5173)));
