const {chromium}=require('playwright'),fs=require('fs'),{PNG}=require('pngjs'),d='./'
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']}),live={},out=[]
for(let side of ['live','local']){
let p=await b.newPage({viewport:{width:960,height:640},serviceWorkers:'block'})
p.on('pageerror',e=>console.log(e.stack))
await p.goto((side==='live'?'https://nawara-group.vercel.app':'http://127.0.0.1:4188')+'/en/',{waitUntil:'domcontentloaded',timeout:60000})
await p.waitForSelector('canvas',{timeout:20000});await p.waitForTimeout(4000)
for(let y of [2600,4900,6550]){
await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y)
await p.waitForTimeout(3700)
let actual=await p.evaluate(()=>[scrollY,document.querySelector('canvas')?.getContext('webgl2')?.drawingBufferWidth])
let im=PNG.sync.read(await p.screenshot({path:d+'motion-'+y+'-'+side+'.png'})).data
if(side==='live')live[y]={im,actual}
else {let changed=0,total=0;for(let i=0;i<im.length;i+=4){let m=0;for(let j=i;j<i+3;j++){let delta=Math.abs(im[j]-live[y].im[j]);total+=delta;m=Math.max(m,delta)}if(m>10)changed++}
out.push({y,live:live[y].actual,local:actual,percentOver10:+(changed*400/im.length).toFixed(3),meanChannelError:+(total*4/3/im.length).toFixed(3)})
console.log(out.at(-1));fs.writeFileSync(d+'motion.json',JSON.stringify(out,null,2))}
}await p.close()}await b.close()})().catch(e=>{console.error(e);process.exit(1)})
