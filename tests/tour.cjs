const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
for(let base of ['http://127.0.0.1:4188','https://nawara-group.vercel.app']){
let p=await b.newPage({viewport:{width:1280,height:800},serviceWorkers:'block'}),seen=new Set()
p.on('pageerror',e=>console.log('ERROR',e.message));p.on('response',r=>{if(r.status()>=400)console.log('HTTP',r.status(),r.url());if(!r.url().startsWith('data:'))seen.add(r.url())})
let wait=n=>p.waitForTimeout(n)
await p.goto(base+'/en/',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForSelector('button[aria-label*="first one"]',{state:'attached',timeout:15000})
for(let f of [0.08,.18,.28,.38,.48,.58,.68,.78,.88,1]){await p.evaluate(f=>scrollTo(0,document.body.scrollHeight*f),f);await wait(300)}
for(let slug of ['kabul-plaza-12','darulaman-tower','villa','work-1xijv','work-13yuz']){
console.log(base,slug)
await p.goto(base+'/en/?work='+slug+'&hour=20&sky=rain',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForSelector('[role=dialog] button',{timeout:12000}).catch(()=>{});await wait(2300)
let clicked=new Set()
for(let i=0;i<65;i++){
let next=await p.evaluate(done=>{let buttons=[...document.querySelectorAll('[role=dialog] button,dialog button')].filter(e=>e.offsetWidth&&!e.disabled)
let labels=buttons.map(e=>e.ariaLabel||e.innerText)
for(let re of [/^Level |^Ground|^Apartment /,/m²/,/oak|Walnut|Zoom|Weather|Look up/,/^(Above|Plan|Inside|Outside)$/]){
let j=labels.findIndex((x,k)=>re.test(x)&&!done.includes(x+'#'+labels.slice(0,k).filter(y=>x===y).length));if(j>=0){buttons[j].click();return labels[j]+'#'+labels.slice(0,j).filter(y=>y===labels[j]).length}}
return null},[...clicked]);if(!next)break;clicked.add(next);await wait(180)}
console.log(JSON.stringify([...clicked]));await wait(1100);console.log(await p.evaluate(()=>[location.search,document.querySelectorAll('canvas').length,document.querySelectorAll('[role=dialog] button').length]))
}console.log(JSON.stringify([...seen]));await p.close()}await b.close()})().catch(e=>{console.error(e);process.exit(1)})
