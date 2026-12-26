const {chromium}=require('playwright'),fs=require('fs'),{PNG}=require('pngjs'),d='./'
fs.mkdirSync(d,{recursive:true})
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}),report=[]
for(let [w,h] of [[1366,850],[390,844],[820,1100]])for(let lang of ['en/','']){
let id=w+(lang?'en':'fa'),shots={}
for(let side of ['live','local']){
let p=await b.newPage({viewport:{width:w,height:h},serviceWorkers:'block',reducedMotion:'reduce',hasTouch:w<1000}),errors=[]
p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
let url=(side==='live'?'https://nawara-group.vercel.app/':'http://127.0.0.1:4188/')+lang
await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForFunction(()=>document.querySelectorAll('button').length>=38,null,{timeout:10000}).catch(()=>{});await p.evaluate(()=>document.fonts.ready)
for(let state of ['hero','works',...(id==='1366en'?['viewer']:[])]){
if(state==='works')await p.evaluate(()=>document.querySelector('#works').scrollIntoView({behavior:'instant'}))
if(state==='viewer')await p.locator('button[aria-label*="Kabul Plaza"]').first().evaluate(e=>e.click())
await p.waitForTimeout(state==='viewer'?5500:1600)
let name=id+'-'+state,buf=await p.screenshot({path:d+name+'-'+side+'.png',animations:'disabled'}),im=PNG.sync.read(buf).data
let info=await p.evaluate(()=>[scrollY,document.documentElement.scrollHeight,document.dir,document.querySelectorAll('canvas').length,document.querySelectorAll('button').length])
if(side==='live')shots[state]={im,info}
else {let n=0,total=0;for(let i=0;i<im.length;i+=4){let m=0;for(let j=i;j<i+3;j++){let delta=Math.abs(im[j]-shots[state].im[j]);total+=delta;m=Math.max(m,delta)}if(m>10)n++}
report.push({name,live:shots[state].info,local:info,errors,percentOver10:+(100*n/w/h).toFixed(3),meanChannelError:+(total/w/h/3).toFixed(3)});fs.writeFileSync(d+'results.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report.at(-1)))}
if(state==='viewer')console.log(side,await p.locator('button:visible').evaluateAll(es=>es.map(e=>e.ariaLabel||e.innerText).slice(-35)))
}await p.close()
}}await b.close()})().catch(e=>{console.error(e);process.exit(1)})
