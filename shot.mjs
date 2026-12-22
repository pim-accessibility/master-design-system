import { createServer } from "node:http"; import { readFile } from "node:fs/promises"; import { join, extname } from "node:path";
import { chromium } from "playwright";
const T={".html":"text/html",".css":"text/css",".js":"text/javascript",".woff2":"font/woff2"};
const srv=createServer(async(q,r)=>{try{const p=decodeURIComponent(new URL(q.url,"http://x").pathname);const b=await readFile(join(process.cwd(),p));r.writeHead(200,{"content-type":T[extname(p)]||"application/octet-stream"});r.end(b)}catch{r.writeHead(404).end()}});
await new Promise(r=>srv.listen(8769,r));
const b=await chromium.launch({executablePath:"/usr/bin/google-chrome"});
const list=process.argv.slice(3); const t=process.argv[2];
const c=await b.newContext({viewport:{width:640,height:420}});
let i=0; for (const e of list){const p=await c.newPage(); await p.goto(`http://localhost:8769/docs/exemplos/${e}.html?tema=${t}`); await p.waitForTimeout(250);
 if(e.endsWith("resumo")){await p.click("button[type=submit]");await p.waitForTimeout(200);}
 if(e.endsWith("criar")){await p.fill("#palavra-passe","abc12345");}
 await p.screenshot({path:`/tmp/s-${i++}.png`}); await p.close();}
await b.close();srv.close();
