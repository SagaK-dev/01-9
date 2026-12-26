'use strict';
const assert=require('node:assert/strict');
const {webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href;
(async()=>{const browser=await webkit.launch({headless:true});
for(const [width,height] of [[320,568],[568,320],[1280,800]]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:true});let errors=[],external=[];
 page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});
 await page.goto(url);await page.evaluate(()=>localStorage.setItem('mine-grid-best-hard','-7'));await page.locator('#difficulty').selectOption('hard');assert.equal(await page.locator('#best').textContent(),'–');assert.equal(await page.locator('.cell').count(),144);
 let geometry=await page.evaluate(()=>{const c=document.querySelector('.cell').getBoundingClientRect(),w=document.querySelector('#boardScroll');return {width:c.width,height:c.height,pageOverflow:document.documentElement.scrollWidth>innerWidth,scrollWidth:w.scrollWidth,clientWidth:w.clientWidth}});
 assert.ok(geometry.width>=24-.1&&geometry.height>=24-.1,JSON.stringify(geometry));assert.equal(geometry.pageOverflow,false);
 await page.locator('#flagMode').tap();await page.locator('.cell').nth(0).tap();assert.equal(await page.evaluate('game.cells[0].flag'),true);await page.locator('.cell').nth(0).tap();await page.locator('#flagMode').tap();
 await page.locator('.cell').nth(0).tap();assert.equal(await page.evaluate('game.cells[0].open&&!game.cells[0].mine&&game.cells[0].count===0'),true);
 await page.evaluate('Date.now=()=>999999999999999');await page.waitForTimeout(300);assert.ok(await page.evaluate('game.seconds<10'));
 await page.locator('.cell').nth(11).focus();assert.equal(await page.evaluate('document.activeElement.dataset.index'),'11');if(width===320)assert.ok(await page.evaluate('document.querySelector("#boardScroll").scrollLeft>0'));
 await page.evaluate('game.cells.forEach((c,i)=>{if(!c.mine&&!c.open)document.querySelectorAll(".cell")[i].click()})');assert.equal(await page.evaluate('game.won&&game.ended'),true);assert.ok(Number(await page.evaluate("localStorage.getItem('mine-grid-best-hard')"))>=0);
 await page.locator('#reset').tap();assert.equal(await page.evaluate('game.started'),false);
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('MINE GRID '+width+'×'+height+' PASS',geometry);await page.close();
}
await browser.close()})().catch(e=>{console.error(e);process.exit(1)});
