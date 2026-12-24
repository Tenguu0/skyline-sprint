import { chromium } from '/home/hatch/workspace/qc-tools-2026-12-20/node_modules/playwright/index.mjs';
import http from 'http'; import fs from 'fs'; import path from 'path';
const root='/home/hatch/workspace/games/skyline-sprint';
const mime={'.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4'};
const srv=http.createServer((req,res)=>{let p=path.join(root,req.url==='/'?'index.html':req.url.split('?')[0]);
 fs.readFile(p,(e,d)=>{if(e){res.writeHead(404);res.end();}else{res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'text/plain'});res.end(d);}});});
await new Promise(r=>srv.listen(8931,r));
const browser=await chromium.launch({executablePath:'/home/hatch/.cache/ms-playwright/chromium_headless_shell-1200/chrome-headless-shell-linux64/chrome-headless-shell'});
const page=await browser.newPage({viewport:{width:1280,height:720}});
const errors=[];page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
page.on('pageerror',e=>errors.push(String(e)));
await page.goto('http://localhost:8931/');
await page.waitForTimeout(900);
await page.screenshot({path:root+'/qc/01-logo.png'});
await page.mouse.click(640,360);await page.waitForTimeout(1400);
console.log('state after tap:',await page.evaluate(()=>window.__skyline.state));
await page.screenshot({path:root+'/qc/02-lobby.png'});
await page.evaluate(()=>window.__skyline.start());
await page.waitForTimeout(2600);
console.log('state play:',await page.evaluate(()=>window.__skyline.state));
// hit targets for ~6s
for(let i=0;i<14;i++){const ts=await page.evaluate(()=>window.__skyline.targets());
 if(ts.length)await page.mouse.click(ts[0].x,ts[0].y);await page.waitForTimeout(420);}
console.log('score p1:',await page.evaluate(()=>window.__skyline.score));
await page.screenshot({path:root+'/qc/03-phase1.png'});
await page.evaluate(()=>window.__skyline.warp(31));
await page.waitForTimeout(600);
console.log('phase:',await page.evaluate(()=>window.__skyline.phase));
await page.mouse.move(640,396);await page.mouse.down();
for(let i=0;i<20;i++){await page.mouse.move(640+Math.sin(i*.45)*410,396+Math.sin(i*.85)*115);await page.waitForTimeout(150);}
await page.mouse.up();
console.log('score p2:',await page.evaluate(()=>window.__skyline.score));
await page.screenshot({path:root+'/qc/04-phase2.png'});
await page.evaluate(()=>window.__skyline.warp(61));
await page.waitForTimeout(800);
for(let i=0;i<10;i++){const ts=await page.evaluate(()=>window.__skyline.targets());
 if(ts.length)await page.mouse.click(ts[0].x,ts[0].y);await page.waitForTimeout(380);}
console.log('phase/score p3:',await page.evaluate(()=>[window.__skyline.phase,window.__skyline.score]));
await page.screenshot({path:root+'/qc/05-phase3.png'});
await page.evaluate(()=>window.__skyline.warp(91));
await page.waitForTimeout(900);
let decoysSeen=0;
for(let i=0;i<16;i++){const ts=await page.evaluate(()=>window.__skyline.targets());decoysSeen+=ts.filter(t=>t.decoy).length;const real=ts.find(t=>!t.decoy);if(real)await page.mouse.click(real.x,real.y);await page.waitForTimeout(360);}
console.log('phase/score p4 decoysSeen:',await page.evaluate(()=>[window.__skyline.phase,window.__skyline.score,window.__skyline.gameLen()]),decoysSeen);
await page.screenshot({path:root+'/qc/08-phase4.png'});
await page.evaluate(()=>window.__skyline.warp(119.6));
await page.waitForTimeout(900);
console.log('state end:',await page.evaluate(()=>window.__skyline.state));
await page.screenshot({path:root+'/qc/06-end.png'});
await page.fill('#nameInput','ZULFAN');await page.click('#nameSave');await page.waitForTimeout(300);
console.log('lb:',await page.evaluate(()=>localStorage.getItem('skyline-lb')));
// portrait rotate overlay
await page.setViewportSize({width:390,height:844});await page.waitForTimeout(400);
await page.screenshot({path:root+'/qc/07-portrait.png'});
console.log('console errors:',JSON.stringify(errors));
await browser.close();srv.close();
